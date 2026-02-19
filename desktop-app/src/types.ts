export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
    unitPrice?: number;
    options?: string[];
    obs?: string;
    selectedSauces?: any[];
    freeSauce?: any;
    selectedSize?: any;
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
    deliveryFee?: number;
    subtotal?: number;
    status: 'pending' | 'preparing' | 'delivery' | 'completed' | 'cancelled';
    taxaEntrega?: number; // Campo adicionado conforme solicitado
    opcionais?: string[]; // Campo para compatibilidade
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
