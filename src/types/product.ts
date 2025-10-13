export interface Product {
    pid: string;
    name: string;
    price: string;
    description: string;
    imageUrl: string;
    category: string;
}

export interface ProductFilters {
    name?: string;
    category?: string;
    priceMin?: number;
    priceMax?: number;
}
