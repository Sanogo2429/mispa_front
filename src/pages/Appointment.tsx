import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import servicesData from '@/data/services.json';
import timeSlotsData from '@/data/timeSlots.json';

const steps = [
  { id: 1, title: 'Service', icon: Calendar },
  { id: 2, title: 'Date & Heure', icon: Clock },
  { id: 3, title: 'Confirmation', icon: Check },
];

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(
    searchParams.get('service')
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Generate dates for next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  });

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const formatDisplayDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  };

  const getAvailableSlots = (date: string) => {
    const bookedSlots = timeSlotsData.bookedSlots[date as keyof typeof timeSlotsData.bookedSlots] || [];
    return timeSlotsData.slots.filter((slot) => !bookedSlots.includes(slot));
  };

  const selectedServiceData = servicesData.find((s) => s.id === selectedService);

  const handleConfirm = () => {
    if (!isAuthenticated) {
      toast({
        title: 'Connexion requise',
        description: 'Veuillez vous connecter pour confirmer votre rendez-vous.',
        variant: 'destructive',
      });
      navigate('/connexion');
      return;
    }

    toast({
      title: 'Rendez-vous confirmé !',
      description: `Votre rendez-vous pour "${selectedServiceData?.name}" le ${selectedDate} à ${selectedTime} est confirmé.`,
    });
    navigate('/profil');
  };

  return (
    <Layout>
      <section className="py-12 bg-background min-h-[calc(100vh-5rem)]">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl mb-8 text-center">Prendre Rendez-vous</h1>

          {/* Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      'flex items-center justify-center w-12 h-12 rounded-full border-2 transition-colors',
                      currentStep >= step.id
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'border-muted text-muted-foreground'
                    )}
                  >
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span
                    className={cn(
                      'ml-3 font-medium hidden sm:block',
                      currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        'w-12 sm:w-24 h-0.5 mx-4',
                        currentStep > step.id ? 'bg-primary' : 'bg-muted'
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="max-w-4xl mx-auto">
            {currentStep === 1 && (
              <div className="animate-fade-in">
                <h2 className="font-display text-2xl mb-6 text-center">
                  Choisissez votre soin
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {servicesData.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={cn(
                        'p-6 rounded-lg border text-left transition-all',
                        selectedService === service.id
                          ? 'border-primary bg-primary/5 shadow-luxury'
                          : 'border-border bg-card hover:border-primary/50'
                      )}
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-display text-xl mb-1">{service.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {service.duration} min
                          </p>
                          <p className="text-primary font-display text-lg">
                            {service.price}€
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end mt-8">
                  <Button
                    size="lg"
                    disabled={!selectedService}
                    onClick={() => setCurrentStep(2)}
                    className="gap-2"
                  >
                    Continuer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="animate-fade-in">
                <h2 className="font-display text-2xl mb-6 text-center">
                  Choisissez une date et un horaire
                </h2>

                {/* Date Selection */}
                <div className="mb-8">
                  <h3 className="font-medium mb-4">Date</h3>
                  <div className="flex gap-3 overflow-x-auto pb-4">
                    {dates.map((date) => (
                      <button
                        key={formatDate(date)}
                        onClick={() => {
                          setSelectedDate(formatDate(date));
                          setSelectedTime(null);
                        }}
                        className={cn(
                          'flex flex-col items-center p-4 rounded-lg border min-w-[100px] transition-all',
                          selectedDate === formatDate(date)
                            ? 'border-primary bg-primary/5'
                            : 'border-border bg-card hover:border-primary/50'
                        )}
                      >
                        <span className="text-sm text-muted-foreground">
                          {formatDisplayDate(date).split(' ')[0]}
                        </span>
                        <span className="font-display text-2xl">{date.getDate()}</span>
                        <span className="text-sm text-muted-foreground">
                          {formatDisplayDate(date).split(' ')[2]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && (
                  <div className="mb-8">
                    <h3 className="font-medium mb-4">Horaire</h3>
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                      {getAvailableSlots(selectedDate).map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={cn(
                            'py-3 px-4 rounded-lg border text-center transition-all',
                            selectedTime === slot
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card hover:border-primary/50'
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {getAvailableSlots(selectedDate).length === 0 && (
                      <p className="text-muted-foreground text-center py-8">
                        Aucun créneau disponible pour cette date.
                      </p>
                    )}
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setCurrentStep(1)}
                    className="gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Retour
                  </Button>
                  <Button
                    size="lg"
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => setCurrentStep(3)}
                    className="gap-2"
                  >
                    Continuer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="animate-fade-in max-w-lg mx-auto">
                <div className="bg-card p-8 rounded-lg border border-border text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="h-10 w-10 text-primary" />
                  </div>
                  <h2 className="font-display text-3xl mb-6">Confirmez votre rendez-vous</h2>
                  
                  <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
                    <div className="flex gap-4 mb-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                        <img
                          src={selectedServiceData?.image}
                          alt={selectedServiceData?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-xl">{selectedServiceData?.name}</h3>
                        <p className="text-muted-foreground">{selectedServiceData?.duration} min</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span>{new Date(selectedDate!).toLocaleDateString('fr-FR', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-primary" />
                        <span>{selectedTime}</span>
                      </div>
                    </div>
                    <hr className="my-4 border-border" />
                    <div className="flex justify-between">
                      <span className="font-display text-xl">Total</span>
                      <span className="font-display text-xl text-primary">
                        {selectedServiceData?.price}€
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setCurrentStep(2)}
                      className="flex-1"
                    >
                      Modifier
                    </Button>
                    <Button size="lg" onClick={handleConfirm} className="flex-1">
                      Confirmer
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
