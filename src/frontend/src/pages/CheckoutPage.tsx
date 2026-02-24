import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../hooks/useCart';
import { usePlaceOrder } from '../hooks/useQueries';
import OrderSummary from '../components/checkout/OrderSummary';
import ShippingForm from '../components/checkout/ShippingForm';
import { useEffect } from 'react';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, totalPrice, isLoading } = useCart();
  const placeOrderMutation = usePlaceOrder();

  useEffect(() => {
    if (!isLoading && cartItems.length === 0) {
      navigate({ to: '/cart' });
    }
  }, [cartItems.length, isLoading, navigate]);

  const handlePlaceOrder = async () => {
    try {
      const orderId = await placeOrderMutation.mutateAsync();
      navigate({ to: '/order-confirmation/$orderId', params: { orderId } });
    } catch (error) {
      console.error('Failed to place order:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="mb-8 text-4xl font-bold tracking-tight">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ShippingForm
            onSubmit={handlePlaceOrder}
            isSubmitting={placeOrderMutation.isPending}
          />
        </div>

        <div>
          <div className="sticky top-20">
            <OrderSummary cartItems={cartItems} totalPrice={totalPrice} />
          </div>
        </div>
      </div>
    </div>
  );
}
