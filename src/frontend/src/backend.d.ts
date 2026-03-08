import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    name: string;
    description: string;
    category: string;
    priceINR: bigint;
}
export interface ContactMessage {
    name: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface Review {
    date: bigint;
    reviewText: string;
    reviewerName: string;
    rating: bigint;
}
export interface backendInterface {
    addContactMessage(name: string, phone: string, message: string): Promise<void>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllMenuItems(): Promise<Array<MenuItem>>;
    getAllReviews(): Promise<Array<Review>>;
    initializeDefaults(): Promise<void>;
}
