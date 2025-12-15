import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, Heart, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import servicesData from '@/data/services.json';
import reviewsData from '@/data/reviews.json';

export default function Index() {
  const featuredServices = servicesData.slice(0, 3);
  const testimonials = reviewsData.filter((r) => r.type === 'service').slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-luxury overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in">
            <p className="text-primary font-medium tracking-widest uppercase mb-4">
              Institut de Beauté
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory leading-tight mb-6">
              L'Art de la Beauté<br />
              <span className="text-primary">Sublimée</span>
            </h1>
            <p className="text-taupe text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Offrez-vous une parenthèse de luxe et de bien-être. Nos experts vous accueillent dans un cadre d'exception pour révéler votre beauté naturelle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/rendez-vous">
                <Button size="lg" className="gap-2 w-full sm:w-auto">
                  Réserver maintenant
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-ivory/30 text-ivory hover:bg-ivory/10">
                  Découvrir nos soins
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-lg bg-card border border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-3">Expertise Premium</h3>
              <p className="text-muted-foreground">
                Des professionnels certifiés utilisant les meilleures marques cosmétiques.
              </p>
            </div>
            <div className="text-center p-8 rounded-lg bg-card border border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-3">Soins Personnalisés</h3>
              <p className="text-muted-foreground">
                Chaque protocole est adapté à vos besoins spécifiques.
              </p>
            </div>
            <div className="text-center p-8 rounded-lg bg-card border border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl mb-3">Flexibilité Totale</h3>
              <p className="text-muted-foreground">
                Réservez en ligne 24h/24 et gérez vos rendez-vous facilement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary font-medium tracking-widest uppercase mb-3">Nos Soins</p>
            <h2 className="font-display text-4xl md:text-5xl mb-4">Services d'Exception</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez notre sélection de soins signature, conçus pour vous offrir une expérience unique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="group bg-card rounded-lg overflow-hidden border border-border shadow-luxury hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-primary text-sm font-medium mb-2">{service.category}</p>
                  <h3 className="font-display text-2xl mb-3">{service.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-primary">{service.price}€</span>
                    <span className="text-sm text-muted-foreground">{service.duration} min</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg" className="gap-2">
                Voir tous nos services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary font-medium tracking-widest uppercase mb-3">Témoignages</p>
            <h2 className="font-display text-4xl md:text-5xl mb-4">Ce Que Disent Nos Clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((review) => (
              <div key={review.id} className="bg-card p-8 rounded-lg border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{review.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-display text-lg text-primary">
                      {review.userName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{review.userName}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-luxury relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-5xl text-ivory mb-6">
            Prête à Vous Faire Dorloter ?
          </h2>
          <p className="text-taupe text-lg max-w-2xl mx-auto mb-8">
            Réservez votre moment de bien-être dès maintenant et laissez-vous transporter dans notre univers de luxe et de sérénité.
          </p>
          <Link to="/rendez-vous">
            <Button size="lg" className="gap-2">
              Prendre rendez-vous
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}