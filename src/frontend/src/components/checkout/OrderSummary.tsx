import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { CartItemWithProduct } from '../../hooks/useCart';

interface OrderSummaryProps {
  cartItems: CartItemWithProduct[];
  totalPrice: number;
}

export default function OrderSummary({ cartItems, totalPrice }: OrderSummaryProps) {
  const formatPrice = (price: number) => {
    return `$${(price / 100).toFixed(2)}`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {cartItems.map((item) => {
            if (!item.product) return null;
            const itemTotal = Number(item.product.price) * Number(item.quantity);
            return (
              <div key={item.productId} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.product.name} × {item.quantity.toString()}
                </span>
                <span className="font-medium">{formatPrice(itemTotal)}</span>
              </div>
            );
          })}
        </div>

        <Separator />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-accent">{formatPrice(totalPrice)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
