import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    name: string;
    description: string;
    stock: bigint;
    imageUrl: string;
    category: string;
    price: bigint;
}
export interface OrderView {
    id: string;
    status: OrderStatus;
    total: bigint;
    products: Array<[string, bigint]>;
}
export enum OrderStatus {
    Delivered = "Delivered",
    Cancelled = "Cancelled",
    Shipped = "Shipped",
    Pending = "Pending"
}
export interface backendInterface {
    addProduct(id: string, product: Product): Promise<void>;
    addToCart(productId: string, quantity: bigint): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(): Promise<Array<[string, bigint]>>;
    getOrder(orderId: string): Promise<OrderView>;
    getProduct(id: string): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    placeOrder(): Promise<string>;
}
