export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
    options?: string[];
}

export interface Order {
    id: string;
    customerName: string;
    address: string;
    items: OrderItem[];
    paymentMethod: string;
    paymentStatus: 'Pendente' | 'Pago';
    isRecurringCustomer: boolean;
    total: number;
    createdAt: string;
    phone: string; // Adicionado para WhatsApp
    status: 'pending' | 'preparing' | 'delivery' | 'completed' | 'cancelled';
}

export interface Customer {
    id: string;
    name: string;
    phone: string;
    address: string;
    totalOrders: number;
    totalSpent: number;
    lastOrderDate: string;
    isRecurring: boolean;
}
