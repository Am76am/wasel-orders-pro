export type OrderStatus = 
| "new"
| "on_the_way"
| "delivered";


export interface OrderItem {
    name: string;
    qty: number;
    price:number;
}

export interface OrderTimeline {
    step: string;
    at: string;

}

export interface Order {
    id: string;
    customer: string;
    phone: string;
    address: string;

    status: OrderStatus;
    status_ar: string;

    currency: string;
    subtotal: number;
    delivery_fee: number;
    total: number;

    created_at: string;

    items: OrderItem[];
    timeline: OrderTimeline[];
}

export interface OrderData {
    note: string;
    orders: Order[];
}