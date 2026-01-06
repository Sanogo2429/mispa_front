import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, Minus, Plus, ArrowLeft, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';
import { productApi } from '@/services/productApi'; // Notre nouveau service
import { Product, Review } from '@/types'; // Nos types globaux

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      try {
        // Liaison réelle avec Symfony
        const productData = await productApi.getById(Number(id));
        setProduct(productData);
        
        // Optionnel : Si tu as une route API pour les avis
        // const reviewsData = await reviewApi.getByProductId(id);
        // setReviews(reviewsData);
      } catch (error) {
        console.error("Erreur de récupération du produit:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-40">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 font-display text-xl">Recherche de votre produit d'exception...</p>
        </div>
      </Layout>
    );
  }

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
        id: product.id.toString(),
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
          <Link to="/boutique" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Retour à la boutique
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-card border border-border">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {/* Details */}
            <div>
              <h1 className="font-display text-4xl mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="font-display text-4xl text-primary">{product.price}€</span>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Check className="h-4 w-4 text-green-500" />
                <span>{product.stock > 0 ? 'En stock' : 'Rupture de stock'}</span>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-border rounded-lg">
                  <button className="p-3 hover:bg-muted" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="h-4 w-4" /></button>
                  <span className="px-6 font-medium">{quantity}</span>
                  <button className="p-3 hover:bg-muted" onClick={() => setQuantity(quantity + 1)}><Plus className="h-4 w-4" /></button>
                </div>
                <Button size="lg" className="flex-1 gap-2" onClick={handleAddToCart} disabled={product.stock === 0}>
                  <ShoppingBag className="h-5 w-5" /> Ajouter au panier
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}