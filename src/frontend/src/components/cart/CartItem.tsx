import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAddToCart } from '../../hooks/useQueries';
import type { CartItemWithProduct } from '../../hooks/useCart';

interface CartItemProps {
  item: CartItemWithProduct;
}

export default function CartItem({ item }: CartItemProps) {
  const addToCartMutation = useAddToCart();

  const handleUpdateQuantity = async (newQuantity: bigint) => {
    if (newQuantity < BigInt(1)) return;
    try {
      await addToCartMutation.mutateAsync({
        productId: item.productId,
        quantity: newQuantity,
      });
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const handleRemove = async () => {
    try {
      await addToCartMutation.mutateAsync({
        productId: item.productId,
        quantity: BigInt(0),
      });
    } catch (error) {
      console.error('Failed to remove item:', error);
    }
  };

  const formatPrice = (price: bigint) => {
    return `$${(Number(price) / 100).toFixed(2)}`;
  };

  if (!item.product) {
    return null;
  }

  const itemTotal = Number(item.product.price) * Number(item.quantity);

  return (
    <div className="flex gap-4 border-b border-border py-4">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
        <img
          src={item.product.imageUrl || '/assets/generated/product-placeholder-1.dim_400x400.png'}
          alt={item.product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-semibold">{item.product.name}</h3>
          <p className="text-sm text-muted-foreground">{formatPrice(item.product.price)} each</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleUpdateQuantity(item.quantity - BigInt(1))}
              disabled={addToCartMutation.isPending}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-medium">{item.quantity.toString()}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleUpdateQuantity(item.quantity + BigInt(1))}
              disabled={addToCartMutation.isPending}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={handleRemove}
            disabled={addToCartMutation.isPending}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <span className="text-lg font-bold">${(itemTotal / 100).toFixed(2)}</span>
      </div>
    </div>
  );
}
