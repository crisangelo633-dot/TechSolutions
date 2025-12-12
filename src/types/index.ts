export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    category: string;
    imageUrl?: string;
}

export interface Order {
    id: string;
    items: { product: Product; quantity: number }[];
    total: number;
    status: 'pending' | 'completed' | 'cancelled';
    date: Date;
}
