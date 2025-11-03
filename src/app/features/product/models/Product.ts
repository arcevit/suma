export interface IProduct {
    id: string;
    name: string;               
    price: number;
    imageUrl: string;
    quantity?: number;
    description?: string;
}