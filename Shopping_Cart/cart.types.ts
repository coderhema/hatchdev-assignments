export interface Cart {
    id: number,
    userId: number,
    items: CartItem[],
}

export interface CartItem {
    productId: string,
    productName: string,
    unitPrice: number,
    quantity: number,
}

export interface Product {
    id: string,
    name: string,
    description: string,
    unitPrice: number,
    discount: boolean | null,
    
}