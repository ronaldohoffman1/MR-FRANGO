import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import io, { Socket } from 'socket.io-client';
import { Order } from '../types';
import { playNotification } from '../utils/sound';
import notificationIcon from '../assets/favicon.png';

interface SocketContextType {
    socket: Socket | null;
    isConnected: boolean;
    orders: Order[];
    updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

// URL do backend (Local para testes ou Railway para produção)
const SOCKET_URL = 'https://mr-frango-production-1285.up.railway.app';

export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        // Inicializa a conexão
        const socketInstance = io(SOCKET_URL, {
            autoConnect: true,
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
        });

        setSocket(socketInstance);

        socketInstance.on('connect', () => {
            console.log('Conectado ao servidor Socket.io');
            setIsConnected(true);
        });

        socketInstance.on('disconnect', () => {
            console.log('Desconectado do servidor');
            setIsConnected(false);
        });

        // Ouvir novos pedidos
        socketInstance.on('novo-pedido', (newOrder: Order) => {
            console.log('Novo pedido recebido:', newOrder);

            // Adiciona o novo pedido no topo da lista
            setOrders((prev) => [newOrder, ...prev]);

            // Disparar Notificação Nativa
            new Notification('Novo Pedido Recebido!', {
                body: `Cliente: ${newOrder.customerName} - Total: R$ ${newOrder.total.toFixed(2)}`,
                icon: notificationIcon // Caminho do ícone
            });

            // Tocar som de alerta
            playNotification();
        });

        // Ouvir atualização de lista completa (opcional, útil ao reconectar)
        socketInstance.on('lista-pedidos', (currentOrders: Order[]) => {
            setOrders(currentOrders);
        });

        return () => {
            socketInstance.disconnect();
        };
    }, []);

    const updateOrderStatus = (orderId: string, status: Order['status']) => {
        if (socket) {
            socket.emit('atualizar-status', { orderId, status });
            // Atualiza localmente otimisticamente
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
        }
    };

    return (
        <SocketContext.Provider value={{ socket, isConnected, orders, updateOrderStatus }}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => {
    const context = useContext(SocketContext);
    if (context === undefined) {
        throw new Error('useSocket deve ser usado dentro de um SocketProvider');
    }
    return context;
};
