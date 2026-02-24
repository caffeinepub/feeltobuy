import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Check } from 'lucide-react';
import { useAddToCart } from '../../hooks/useQueries';
import type { Product } from '../../backend';

interface ProductCardProps {
  product: Product;
  productId: string;
}

const placeholderImages = [
  '/assets/generated/product-placeholder-1.dim_400x400.png',
  '/assets/generated/product-placeholder-2.dim_400x400.png',
  '/assets/generated/product-placeholder-3.dim_400x400.png',
];

export default function ProductCard({ product, productId }: ProductCardProps) {
  const addToCartMutation = useAddToCart();
  const [imageError, setImageError] = useState(false);
  const [added, setAdded] = useState(false);

  const placeholderIndex = parseInt(productId) % placeholderImages.length;
  const imageSrc = !product.imageUrl || imageError 
    ? placeholderImages[placeholderIndex]
    : product.imageUrl;

  const handleAddToCart = async () => {
    try {
      await addToCartMutation.mutateAsync({
        productId,
        quantity: BigInt(1),
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const formatPrice = (price: bigint) => {
    return `$${(Number(price) / 100).toFixed(2)}`;
  };

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={imageSrc}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        </div>
        <div className="p-4">
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold">{product.name}</h3>
          <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-accent">{formatPrice(product.price)}</span>
            {product.stock > BigInt(0) ? (
              <span className="text-xs text-muted-foreground">In Stock</span>
            ) : (
              <span className="text-xs text-destructive">Out of Stock</span>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full gap-2"
          onClick={handleAddToCart}
          disabled={addToCartMutation.isPending || product.stock === BigInt(0) || added}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
