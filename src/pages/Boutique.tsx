import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Filter, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';
import { useProducts, Product } from '@/hooks/useProducts';

export default function Boutique() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { addItem } = useCart();
  const { toast } = useToast();
  const { data: products = [], isLoading, error } = useProducts();

  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast({
      title: 'Produit ajouté',
      description: `${product.name} a été ajouté au panier.`,
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-gradient-luxury relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1920')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-primary font-medium tracking-widest uppercase mb-4">
            Notre Boutique
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-ivory mb-6">
            Produits de Luxe
          </h1>
          <p className="text-taupe text-lg max-w-2xl mx-auto">
            Prolongez l'expérience Mispa chez vous avec notre sélection de cosmétiques d'exception.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-3 text-muted-foreground">Chargement des produits...</span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-20">
              <p className="text-destructive mb-4">Erreur lors du chargement des produits.</p>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Réessayer
              </Button>
            </div>
          )}

          {/* Filters */}
          {!isLoading && !error && (
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Filter className="h-5 w-5 text-muted-foreground" />
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === 'all' ? 'Tous' : category}
                </Button>
              ))}
            </div>
          )}

          {/* Products Grid */}
          {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="group bg-card rounded-lg overflow-hidden border border-border shadow-luxury hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Link to={`/boutique/${product.id}`}>
                  <div className="aspect-square overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.originalPrice && (
                      <span className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-xs font-medium px-2 py-1 rounded">
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-5">
                  <p className="text-primary text-xs font-medium mb-1">{product.brand}</p>
                  <Link to={`/boutique/${product.id}`}>
                    <h3 className="font-display text-xl mb-2 hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-muted-foreground text-sm">
                      ({product.reviews} avis)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xl text-primary">
                        {product.price}€
                      </span>
                      {product.originalPrice && (
                        <span className="text-muted-foreground text-sm line-through">
                          {product.originalPrice}€
                        </span>
                      )}
                    </div>
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </Button>
                  </div>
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
