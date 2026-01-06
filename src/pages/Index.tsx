import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, Heart, Clock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { beautyService } from '@/services/serviceApi'; // Import du service
import { ServiceBeauty } from '@/types';

export default function Index() {
  const [featuredServices, setFeaturedServices] = useState<ServiceBeauty[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await beautyService.getAll();
        setFeaturedServices(data.slice(0, 3));
      } catch (error) {
        console.error("Erreur accueil:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <Layout>
      {/* Hero Section inchangée */}
      {/* ... (Garder le code du Hero) ... */}

      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl mb-4">Services d'Exception</h2>
          </div>

          {isLoading ? (
            <div className="flex justify-center"><Loader2 className="animate-spin" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredServices.map((service) => (
                <div key={service.id} className="bg-card rounded-lg overflow-hidden border border-border">
                   <img src={service.image} alt={service.name} className="w-full h-48 object-cover" />
                   <div className="p-6">
                     <h3 className="font-display text-2xl mb-3">{service.name}</h3>
                     <span className="text-primary font-bold">{service.price}€</span>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}