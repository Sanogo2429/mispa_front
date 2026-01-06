import { useEffect, useState } from 'react'; //
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { beautyService } from '@/services/serviceApi'; //
import { ServiceBeauty } from '@/types'; //

export default function Services() {
  // État pour stocker les services du Back-end
  const [services, setServices] = useState<ServiceBeauty[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Calcul des catégories dynamiques à partir des données reçues
  const categories = [...new Set(services.map((s) => s.category || "Autres"))];

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await beautyService.getAll();
        setServices(data);
      } catch (error) {
        console.error("Erreur de chargement des services:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadServices();
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-gradient-luxury relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-primary font-medium tracking-widest uppercase mb-4">Nos Prestations</p>
          <h1 className="font-display text-5xl md:text-6xl text-ivory mb-6">Services d'Exception</h1>
          <p className="text-taupe text-lg max-w-2xl mx-auto">
            Découvrez notre gamme complète de soins, conçus pour sublimer votre beauté.
          </p>
        </div>
      </section>

      {/* État de chargement */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-40 bg-background">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-primary font-display text-xl">Préparation de votre expérience luxe...</p>
        </div>
      ) : (
        /* Services by Category */
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            {categories.map((category) => (
              <div key={category} className="mb-16 last:mb-0">
                <h2 className="font-display text-3xl mb-8 pb-4 border-b border-border">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services
                    .filter((s) => (s.category || "Autres") === category)
                    .map((service, index) => (
                      <div
                        key={service.id}
                        className="group bg-card rounded-lg overflow-hidden border border-border shadow-luxury hover:shadow-xl transition-all duration-300 animate-slide-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-6">
                          <h3 className="font-display text-2xl mb-3">{service.name}</h3>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                            {service.description}
                          </p>
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span className="text-sm">{service.duration}</span>
                            </div>
                            <span className="font-display text-2xl text-primary">{service.price}€</span>
                          </div>
                          <Link to={`/rendez-vous?service=${service.id}`}>
                            <Button className="w-full gap-2">
                              Réserver
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </Layout>
  );
}