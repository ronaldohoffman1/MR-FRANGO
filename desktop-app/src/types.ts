export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
    options?: string[];
    obs?: string;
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
    cep?: string;
    changeFor?: string;
    status: 'pending' | 'preparing' | 'delivery' | 'completed' | 'cancelled';
}

export interface Customer {
    id: string;
    name: string;
    phone: string;
    address: string;
    cep?: string;
    totalOrders: number;
    totalSpent: number;
    lastOrderDate: string;
    isRecurring: boolean;
}
