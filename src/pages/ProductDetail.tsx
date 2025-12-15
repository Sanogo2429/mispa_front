import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, Minus, Plus, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';
import productsData from '@/data/products.json';
import reviewsData from '@/data/reviews.json';

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toast } = useToast();

  const product = productsData.find((p) => p.id === id);
  const productReviews = reviewsData.filter((r) => r.type === 'product' && r.targetId === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-4xl mb-4">Produit non trouvé</h1>
          <Link to="/boutique">
            <Button>Retour à la boutique</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }
    toast({
      title: 'Produit ajouté',
      description: `${quantity}x ${product.name} ajouté(s) au panier.`,
    });
  };

  return (
    <Layout>
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la boutique
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-card border border-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div>
              <p className="text-primary font-medium mb-2">{product.brand}</p>
              <h1 className="font-display text-4xl mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-primary text-primary'
                          : 'text-muted'
                      }`}
                    />
                  ))}
                  <span className="ml-2 font-medium">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">
                  ({product.reviews} avis)
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="font-display text-4xl text-primary">
                  {product.price}€
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">
                    {product.originalPrice}€
                  </span>
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Check className="h-4 w-4 text-green-500" />
                <span>{product.stock > 10 ? 'En stock' : `Plus que ${product.stock} en stock`}</span>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    className="p-3 hover:bg-muted transition-colors"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-6 font-medium">{quantity}</span>
                  <button
                    className="p-3 hover:bg-muted transition-colors"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart}>
                  <ShoppingBag className="h-5 w-5" />
                  Ajouter au panier
                </Button>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="font-display text-xl mb-4">Catégorie</h3>
                <span className="inline-block bg-secondary px-3 py-1 rounded-full text-sm">
                  {product.category}
                </span>
              </div>
            </div>
          </div>

          {/* Reviews */}
          {productReviews.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-3xl mb-8">Avis Clients</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {productReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-card p-6 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground mb-4 italic">"{review.comment}"</p>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{review.userName}</span>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
