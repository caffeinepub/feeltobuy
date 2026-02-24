import { useMemo } from 'react';
import { useGetCart, useGetAllProducts } from './useQueries';
import type { Product } from '../backend';

export interface CartItemWithProduct {
  productId: string;
  quantity: bigint;
  product?: Product;
}

export function useCart() {
  const { data: cartItems = [], isLoading: isCartLoading } = useGetCart();
  const { data: products = [], isLoading: isProductsLoading } = useGetAllProducts();

  const cartWithProducts = useMemo<CartItemWithProduct[]>(() => {
    return cartItems.map(([productId, quantity]) => {
      const product = products.find((p, index) => index.toString() === productId);
      return {
        productId,
        quantity,
        product,
      };
    });
  }, [cartItems, products]);

  const totalPrice = useMemo(() => {
    return cartWithProducts.reduce((sum, item) => {
      if (item.product) {
        return sum + Number(item.product.price) * Number(item.quantity);
      }
      return sum;
    }, 0);
  }, [cartWithProducts]);

  const itemCount = useMemo(() => {
    return cartWithProducts.reduce((sum, item) => sum + Number(item.quantity), 0);
  }, [cartWithProducts]);

  return {
    cartItems: cartWithProducts,
    totalPrice,
    itemCount,
    isLoading: isCartLoading || isProductsLoading,
  };
}
