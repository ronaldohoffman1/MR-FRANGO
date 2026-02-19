import React, { useState, useEffect } from 'react';
import { useSocket } from '../contexts/SocketContext';
import { Bell, ShoppingBag, CheckCircle, User, DollarSign, Clock, MapPin, CreditCard, Award, TrendingUp, Bike, FileText } from 'lucide-react';
import { playStoreToggle } from '../utils/sound';
import CustomerRegistrationModal, { CustomerData } from './CustomerRegistrationModal';
import cardapioImg from '../assets/cardapio.jpg';
import logoImg from '../assets/favicon.png';

const Dashboard: React.FC = () => {
    const { orders, updateOrderStatus } = useSocket();

    // DEBUG BASE SOLICITADO
    console.log('DASHBOARD ORDERS:', orders);

    const [activeTab, setActiveTab] = useState<'pending' | 'history' | 'customers' | 'delivery' | 'analytics' | 'menu'>('pending');
    console.log('Cardapio Image Path:', cardapioImg);
    const [isStoreOpen, setIsStoreOpen] = useState(false);

    // Fetch initial status
    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const response = await fetch('https://mr-frango-production-1285.up.railway.app/api/status');
                if (response.ok) {
                    const data = await response.json();
                    setIsStoreOpen(data.isOpen);
                    console.log('Status da loja sincronizado:', data.isOpen);
                }
            } catch (error) {
                console.error('Erro ao buscar status da loja:', error);
            }
        };
        fetchStatus();
    }, []);

    // Customer Modal State
    const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
    const [currentCustomerData, setCurrentCustomerData] = useState<CustomerData | undefined>(undefined);
    const [verifiedCustomers, setVerifiedCustomers] = useState<string[]>([]); // Store verified names
    const [manualCustomers, setManualCustomers] = useState<CustomerData[]>([]); // Store manually created customers
    const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<typeof orders[0] | null>(null);

    // LOG DE INSPEÇÃO DO PEDIDO (SOLICITADO)
    if (selectedOrderForDetails) {
        console.log('--- INSPECIONANDO PEDIDO ---', selectedOrderForDetails);
    }

    const handleOpenCustomerModal = (customerName?: string, phone?: string, address?: string, cep?: string) => {
        console.log('handleOpenCustomerModal called with:', { customerName, phone, cep });
        if (customerName) {
            let parsedStreet = address || '';
            let parsedNumber = '';
            let parsedNeighborhood = '';
            // Tentativa de parsear endereço formato: "Rua X, 123 - Bairro Y"
            if (address && address.includes(',')) {
                const parts = address.split(',');
                parsedStreet = parts[0].trim();
                const rest = parts.slice(1).join(',');
                if (rest.includes('-')) {
                    const numberParts = rest.split('-');
                    parsedNumber = numberParts[0].trim();
                    parsedNeighborhood = numberParts.slice(1).join('-').trim();
                } else {
                    parsedNumber = rest.trim();
                }
            } else if (address && address.includes('-')) {
                // Fallback para formato "Rua X - 123" ou similar
                const parts = address.split('-');
                parsedStreet = parts[0].trim();
                parsedNeighborhood = parts[1].trim();
            }

            // Edit/Register existing from list
            setCurrentCustomerData({
                name: customerName,
                phone: phone || '',
                cep: cep || '',
                neighborhood: parsedNeighborhood,
                street: parsedStreet,
                number: parsedNumber,
                complement: ''
            });
        } else {
            // New empty customer
            console.log('Resetting customer data for new entry');
            setCurrentCustomerData(undefined);
        }
        setIsCustomerModalOpen(true);
    };

    const handleSaveCustomer = (data: CustomerData) => {
        console.log("Customer Saved:", data);
        setVerifiedCustomers(prev => [...prev, data.name]);
        // Add to manual list if not already there (simple check by name)
        setManualCustomers(prev => {
            if (prev.find(c => c.name === data.name)) return prev;
            return [...prev, data];
        });
        setIsCustomerModalOpen(false);
        setActiveTab('customers');
    };

    const activeOrders = orders.filter(o => ['pending', 'preparing', 'delivery'].includes(o.status));

    // Dados de Taxa de Entrega (Baseados no arquivo src/utils/deliveryData.js)
    const deliveryRates = [
        { neighborhood: 'Retirada no Balcão', price: 0.00 },
        { neighborhood: 'Aarão Reis', price: 5.00 },
        { neighborhood: 'Aeroporto', price: 15.00 },
        { neighborhood: 'Campo Alegre', price: 7.00 },
        { neighborhood: 'Candelária', price: 12.00 },
        { neighborhood: 'Cidade Nova', price: 10.00 },
        { neighborhood: 'Copacabana', price: 15.00 },
        { neighborhood: 'Dom Silvério', price: 8.00 },
        { neighborhood: 'Dona Clara', price: 5.00 },
        { neighborhood: 'Eymard', price: 7.00 },
        { neighborhood: 'Fernão Dias', price: 7.00 },
        { neighborhood: 'Floramar', price: 7.00 },
        { neighborhood: 'Guarani', price: 5.00 },
        { neighborhood: 'Heliópolis', price: 5.00 },
        { neighborhood: 'Indaia', price: 5.00 },
        { neighborhood: 'Ipiranga', price: 15.00 },
        { neighborhood: 'Itapoã', price: 7.00 },
        { neighborhood: 'Jaqueline', price: 10.00 },
        { neighborhood: 'Jaraguá', price: 5.00 },
        { neighborhood: 'Jardim Atlântico', price: 15.00 },
        { neighborhood: 'Jardim Comerciários', price: 15.00 },
        { neighborhood: 'Jardim Europa', price: 15.00 },
        { neighborhood: 'Jardim Felicidade', price: 8.00 },
        { neighborhood: 'Jardim Guanabara', price: 8.00 },
        { neighborhood: 'Jardim Leblon', price: 15.00 },
        { neighborhood: 'Juliana', price: 12.00 },
        { neighborhood: 'Lajedo', price: 15.00 },
        { neighborhood: 'Leticia', price: 12.00 },
        { neighborhood: 'Liberdade', price: 7.00 },
        { neighborhood: 'Mantiqueira', price: 10.00 },
        { neighborhood: 'Maria Goretti', price: 15.00 },
        { neighborhood: 'Maria Virginia', price: 10.00 },
        { neighborhood: 'Minaslândia', price: 5.00 },
        { neighborhood: 'Novo Aarão Reis', price: 10.00 },
        { neighborhood: 'Novo Tupi', price: 12.00 },
        { neighborhood: 'Ouro Minas', price: 10.00 },
        { neighborhood: 'Palmares', price: 7.00 },
        { neighborhood: 'Pirajá', price: 7.00 },
        { neighborhood: 'Planalto', price: 6.00 },
        { neighborhood: 'Primeiro de Maio', price: 7.00 },
        { neighborhood: 'Ribeiro de Abreu', price: 15.00 },
        { neighborhood: 'Rio Branco', price: 15.00 },
        { neighborhood: 'Santa Branca', price: 10.00 },
        { neighborhood: 'Santa Cruz', price: 8.00 },
        { neighborhood: 'Santa Mônica', price: 10.00 },
        { neighborhood: 'Santa Rosa', price: 8.00 },
        { neighborhood: 'São Bernardo', price: 0.00 },
        { neighborhood: 'São Gabriel', price: 5.00 },
        { neighborhood: 'São João Batista', price: 10.00 },
        { neighborhood: 'São Paulo', price: 10.00 },
        { neighborhood: 'São Tomaz', price: 5.00 },
        { neighborhood: 'Serra Verde', price: 12.00 },
        { neighborhood: 'Silveira', price: 8.00 },
        { neighborhood: 'Tupi', price: 8.00 },
        { neighborhood: 'União', price: 10.00 },
        { neighborhood: 'Vila Cloris', price: 7.00 },
        { neighborhood: 'Vila Suzana', price: 5.00 },
    ];

    // Cálculo de período de vendas (Reseta todos os dias às 17h)
    const getBillingStartTime = () => {
        const now = new Date();
        const today17h = new Date(now);
        today17h.setHours(17, 0, 0, 0);

        if (now < today17h) {
            // Se for antes das 17h, conta desde as 17h de ontem
            const yesterday17h = new Date(now);
            yesterday17h.setDate(yesterday17h.getDate() - 1);
            yesterday17h.setHours(17, 0, 0, 0);
            return yesterday17h;
        } else {
            // Se for depois das 17h, conta desde as 17h de hoje
            return today17h;
        }
    };

    const billingStartTime = getBillingStartTime();

    const ordersToday = orders.filter(o => {
        const orderDate = new Date(o.createdAt);
        return orderDate >= billingStartTime && o.status !== 'cancelled';
    });

    const totalBilling = ordersToday.reduce((acc, curr) => acc + curr.total, 0);
    const totalOrdersToday = ordersToday.length;

    const totalBillingMonth = orders
        .filter(o => o.status !== 'cancelled')
        .reduce((acc, curr) => acc + curr.total, 0);

    // Lógica de Produtos Mais Vendidos
    const getTopProducts = () => {
        const productStats: { [key: string]: { name: string, quantity: number, total: number } } = {};

        orders.filter(o => o.status !== 'cancelled').forEach(order => {
            order.items.forEach(item => {
                const key = item.name + (item.obs && item.obs.includes('Tamanho') ? ` (${item.obs.replace('Tamanho: ', '')})` : '');
                if (!productStats[key]) {
                    productStats[key] = { name: key, quantity: 0, total: 0 };
                }
                productStats[key].quantity += item.quantity;
                productStats[key].total += (item.price * item.quantity);
            });
        });

        return Object.values(productStats)
            .sort((a, b) => b.quantity - a.quantity)
            .slice(0, 5);
    };

    const topProducts = getTopProducts();

    return (
        <div className="flex h-screen bg-dark text-white font-body overflow-hidden">
            {/* Sidebar */}
            <aside className="w-72 bg-card-bg border-r border-gray-800 flex flex-col shadow-2xl z-10">
                <div className="p-8 flex flex-col items-center border-b border-gray-800 bg-gradient-to-b from-dark to-card-bg">
                    <img
                        src={logoImg}
                        alt="Mr. Frango Logo"
                        className="w-40 h-40 object-contain mb-4 drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                    />
                    <h1 className="font-display text-3xl tracking-wider text-primary">Mr. Frango</h1>
                    <span className="text-gray-500 text-xs tracking-widest uppercase mt-1">Painel Gerencial</span>
                </div>

                <nav className="flex-1 p-6 space-y-4 overflow-y-auto custom-scrollbar">
                    <button
                        onClick={() => setActiveTab('pending')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${activeTab === 'pending'
                            ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-primary/30 transform scale-105'
                            : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === 'pending' ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                            <ShoppingBag size={22} />
                        </div>
                        <span className="font-bold text-lg">Pedidos</span>
                        {activeOrders.length > 0 && (
                            <span className="ml-auto bg-white text-primary font-bold text-xs px-2.5 py-1 rounded-full shadow-sm animate-pulse">
                                {activeOrders.length}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={() => setActiveTab('menu')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${activeTab === 'menu'
                            ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-primary/30 transform scale-105'
                            : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === 'menu' ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                            <FileText size={22} />
                        </div>
                        <span className="font-bold text-lg">Cardápio</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('customers')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${activeTab === 'customers'
                            ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-primary/30 transform scale-105'
                            : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === 'customers' ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                            <User size={22} />
                        </div>
                        <span className="font-bold text-lg">Clientes</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('delivery')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${activeTab === 'delivery'
                            ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-primary/30 transform scale-105'
                            : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === 'delivery' ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                            <Bike size={22} />
                        </div>
                        <span className="font-bold text-lg">Taxas Entrega</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('analytics')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${activeTab === 'analytics'
                            ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-primary/30 transform scale-105'
                            : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === 'analytics' ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                            <TrendingUp size={22} />
                        </div>
                        <span className="font-bold text-lg">Mais Vendidos</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('history')}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 group ${activeTab === 'history'
                            ? 'bg-gradient-to-r from-primary to-primary-hover text-white shadow-lg shadow-primary/30 transform scale-105'
                            : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${activeTab === 'history' ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                            <DollarSign size={22} />
                        </div>
                        <span className="font-bold text-lg">Finanças</span>
                    </button>
                </nav>

                <div className="p-6 bg-gray-900/50">
                    <button
                        onClick={async () => {
                            const novoEstado = !isStoreOpen;
                            try {
                                playStoreToggle();

                                // ATUALIZAÇÃO NO SERVIDOR (PARTE 2 DO PEDIDO)
                                await fetch('https://mr-frango-production-1285.up.railway.app/api/status', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ isOpen: novoEstado })
                                });

                                setIsStoreOpen(novoEstado);
                                console.log(`Loja ${novoEstado ? 'ABRIRU' : 'FECHOU'} no servidor.`);
                            } catch (error) {
                                console.error('Erro ao mudar status da loja:', error);
                                alert('Erro de conexão ao mudar status da loja.');
                            }
                        }}
                        className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg ${isStoreOpen
                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/30'
                            : 'bg-green-500 hover:bg-green-600 text-white shadow-green-500/30'
                            }`}
                    >
                        <div className={`w-3 h-3 rounded-full ${isStoreOpen ? 'bg-white' : 'bg-white animate-pulse'}`}></div>
                        <span className="uppercase tracking-wide text-sm">
                            {isStoreOpen ? 'FECHAR A LOJA' : 'ABRIR A LOJA'}
                        </span>
                    </button>
                    {isStoreOpen && (
                        <div className="mt-3 flex items-center justify-center gap-2 text-green-400 text-xs font-medium">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Loja Aberta e Recebendo Pedidos
                        </div>
                    )}

                    <div className="mt-2 pt-4 border-t border-gray-800/50 text-center opacity-60 hover:opacity-100 transition-opacity duration-300">
                        <p className="text-[10px] text-gray-500 font-mono">
                            Aplicativo desenvolvido por
                        </p>
                        <p className="text-xs text-primary font-bold mt-1 tracking-wide">
                            Ronaldo Hoffman
                        </p>
                        <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                            (31) 92006-8814
                        </p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-dark p-8 relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>

                {activeTab === 'pending' && (
                    <div className="space-y-8 relative z-0">
                        <header className="flex justify-between items-end border-b border-gray-800 pb-6">
                            <div>
                                <h2 className="text-4xl font-display tracking-wide text-white flex items-center gap-3">
                                    <Bell className="text-secondary" size={32} />
                                    Fila de Pedidos
                                </h2>
                                <p className="text-gray-400 mt-2 font-light">Gerencie os pedidos em tempo real</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <span className="text-primary font-bold text-lg bg-primary/10 px-4 py-2 rounded-lg border border-primary/20">
                                    {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                                </span>
                                <span className="text-gray-400 text-xs font-bold uppercase tracking-widest bg-gray-800 px-3 py-1 rounded border border-gray-700">
                                    TOTAL DE PEDIDOS HOJE: <span className="text-white text-sm ml-1">{totalOrdersToday}</span>
                                </span>
                            </div>
                        </header>

                        {activeOrders.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-[60vh] text-gray-600 bg-card-bg/30 rounded-3xl border-2 border-dashed border-gray-800 animate-in fade-in duration-700">
                                <div className="bg-gray-800 p-6 rounded-full mb-6 text-gray-700">
                                    <CheckCircle size={64} />
                                </div>
                                <p className="text-2xl font-display tracking-wide text-gray-500">Tudo calmo por aqui...</p>
                                <p className="text-sm">Aguardando novos pedidos chegarem.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                                {activeOrders.map((order) => (
                                    <div key={order.id} className="bg-card-bg rounded-xl border border-gray-800 shadow-xl overflow-hidden hover:shadow-2xl hover:border-primary/50 transition-all duration-300 group flex flex-col">
                                        {/* Card Header */}
                                        <div className="px-4 py-3 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-gray-800 flex justify-between items-center relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-full blur-xl transform translate-x-4 -translate-y-4"></div>

                                            <div className="relative z-10 w-full flex justify-between items-center">
                                                <div className="flex flex-col">
                                                    <span className="font-mono text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20 w-fit mb-0.5">
                                                        #{order.id.slice(-4)}
                                                    </span>
                                                    <h3 className="font-bold text-base text-white truncate max-w-[180px]" title={order.customerName}>
                                                        {order.customerName}
                                                    </h3>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded flex items-center gap-1">
                                                        <Clock size={10} />
                                                        {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-4 space-y-3 flex-1">
                                            {/* Items */}
                                            <div className="space-y-1.5 bg-gray-900/30 p-2 rounded-lg border border-gray-800/50">
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                                                        <ShoppingBag size={10} /> Itens
                                                    </p>
                                                    <span className="text-[10px] text-gray-500">{order.items.length} item(s)</span>
                                                </div>
                                                <ul className="space-y-1 max-h-[80px] overflow-y-auto pr-1 custom-scrollbar">
                                                    {order.items.map((item, idx) => (
                                                        <li key={idx} className="flex justify-between items-start text-xs border-b border-gray-800/50 last:border-0 pb-1 last:pb-0">
                                                            <div className="flex items-start gap-2">
                                                                <span className="font-bold text-white bg-gray-800 w-4 h-4 flex items-center justify-center rounded text-[10px] shrink-0 mt-0.5">{item.quantity}</span>
                                                                <div className="text-gray-300 line-clamp-2 leading-tight">
                                                                    {item.name}
                                                                    {item.obs && (
                                                                        <div className="mt-1 space-y-1">
                                                                            {item.obs.split('\n').map((line, lIdx) => (
                                                                                <span
                                                                                    key={lIdx}
                                                                                    className={`block text-[10px] leading-tight ${line.includes('Molho Grátis') || line.includes('•') ? 'text-green-400 font-bold' : 'text-secondary font-medium'}`}
                                                                                >
                                                                                    {line}
                                                                                </span>
                                                                            ))}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Details Grid */}
                                            <div className="grid grid-cols-1 gap-2">
                                                <div className="space-y-0.5">
                                                    <p className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-1">
                                                        <MapPin size={10} /> Entrega
                                                    </p>
                                                    <p className="text-xs text-gray-300 font-medium truncate" title={order.address}>
                                                        {order.address}
                                                    </p>
                                                </div>

                                                <div className="flex justify-between items-end pt-2 border-t border-gray-800/50 mt-1">
                                                    <div className="space-y-0.5">
                                                        <p className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-1">
                                                            <CreditCard size={10} /> Pagamento
                                                        </p>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xs text-white font-bold">{order.paymentMethod}</span>
                                                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm border ${order.paymentStatus === 'Pago'
                                                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                                                : 'bg-red-500/10 text-red-400 border-red-500/20'
                                                                }`}>
                                                                {order.paymentStatus.toUpperCase()}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="text-right">
                                                        <span className="text-[10px] text-gray-500 uppercase font-bold block">Total</span>
                                                        <span className="text-lg font-display text-primary tracking-wide leading-none">
                                                            R$ {order.total.toFixed(2)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card Footer / Actions */}
                                        <div className="px-4 py-3 bg-gray-900 border-t border-gray-800 space-y-2">
                                            {/* BOTÃO DETALHES (RESTAURADO) */}
                                            {/* BOTÃO DETALHES (FORÇADO PARA APARECER) */}
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation(); // Evita conflitos de clique
                                                    console.log('CLIQUE NO BOTÃO DE DETALHES:', order.id);
                                                    setSelectedOrderForDetails(order);
                                                }}
                                                className="w-full bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/30 font-bold py-3 rounded-lg transition-all duration-300 text-xs uppercase tracking-wide flex items-center justify-center gap-2 mb-2"
                                                style={{ display: 'flex', visibility: 'visible', opacity: 1 }} // CSS Inline para garantir visibilidade
                                            >
                                                <FileText size={16} /> Ver Detalhes do Pedido
                                            </button>

                                            {order.status === 'pending' && (
                                                <button
                                                    onClick={() => {
                                                        const nome_cliente = order.customerName;
                                                        const numero_pedido = order.id.slice(-4);
                                                        const itens_do_pedido = order.items.map(item => `   • ${item.quantity}x ${item.name}${item.obs ? ` (${item.obs})` : ''}`).join('\n');

                                                        let status_pagamento = `   - ${order.paymentMethod}`;
                                                        if (order.paymentStatus === 'Pago') {
                                                            status_pagamento = `   - Pago via ${order.paymentMethod}`;
                                                        } else {
                                                            status_pagamento = `   - Pagar via ${order.paymentMethod} na entrega`;
                                                        }

                                                        let info_troco = "   - Não precisa de troco";
                                                        if (order.paymentMethod === 'Dinheiro' && order.changeFor && !order.changeFor.includes('Não')) {
                                                            info_troco = `   - Levar troco para R$ ${order.changeFor}`;
                                                        }

                                                        const message = `Olá, ${nome_cliente}! \nO seu pedido #${numero_pedido} foi confirmado e já está em produção com muito capricho!\n   - Resumo do Pedido:\n${itens_do_pedido}\n   - Pagamento:\n${status_pagamento}\n${info_troco}\n   - Endereço de Entrega:\n   - ${order.address}\n\nAssim que o entregador sair, a gente te avisa. Obrigado por escolher o Mr. Frango!`;

                                                        const rawPhone = order.phone.replace(/\D/g, '');
                                                        const phone = rawPhone.length <= 11 ? `55${rawPhone}` : rawPhone;
                                                        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
                                                        updateOrderStatus(order.id, 'preparing');
                                                    }}
                                                    className="w-full bg-green-600 text-white font-bold py-2 rounded hover:bg-green-500 transition-all duration-300 text-xs uppercase tracking-wide flex items-center justify-center gap-2"
                                                >
                                                    Aceitar Pedido
                                                </button>
                                            )}

                                            {order.status === 'preparing' && (
                                                <button
                                                    onClick={() => {
                                                        const nome_cliente = order.customerName;
                                                        const endereco_entrega = order.address;
                                                        const message = `Olá, ${nome_cliente}! \n- Boas notícias: o nosso motoboy acabou de sair com o seu pedido! \nFique de olho, em breve ele chega aí no endereço: ${endereco_entrega}.\nPrepare a mesa e bom apetite! 🍗🛵`;

                                                        const rawPhone = order.phone.replace(/\D/g, '');
                                                        const phone = rawPhone.length <= 11 ? `55${rawPhone}` : rawPhone;
                                                        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
                                                        updateOrderStatus(order.id, 'delivery');
                                                    }}
                                                    className="w-full bg-secondary text-dark font-bold py-2 rounded hover:bg-yellow-400 transition-all duration-300 text-xs uppercase tracking-wide flex items-center justify-center gap-2"
                                                >
                                                    Enviar Motoboy
                                                </button>
                                            )}

                                            {order.status === 'delivery' && (
                                                <button
                                                    onClick={() => updateOrderStatus(order.id, 'completed')}
                                                    className="w-full bg-gray-700 text-gray-300 font-bold py-2 rounded hover:bg-gray-600 transition-all duration-300 text-xs uppercase tracking-wide flex items-center justify-center gap-2"
                                                >
                                                    Concluir Pedido
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'history' && (
                    <div className="max-w-5xl mx-auto animate-in fade-in duration-500 relative z-0">
                        <header className="mb-10 text-center">
                            <h2 className="text-5xl font-display text-white mb-2">Resumo Financeiro</h2>
                            <p className="text-gray-400">Acompanhe o desempenho das vendas de hoje</p>
                        </header>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            <div className="bg-card-bg p-8 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl transform translate-x-32 -translate-y-32 transition-transform group-hover:scale-150 duration-700"></div>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <p className="text-gray-400 text-sm uppercase font-bold tracking-widest">Faturamento Diário</p>
                                        <div className="p-3 bg-green-500/10 rounded-xl text-green-500">
                                            <DollarSign size={24} />
                                        </div>
                                    </div>
                                    <p className="text-6xl font-display text-white tracking-tight">
                                        R$ {totalBilling.toFixed(2)}
                                    </p>
                                    <p className="text-sm text-green-400 mt-2 font-medium flex items-center gap-1">
                                        <CheckCircle size={14} /> Atualizado em tempo real
                                    </p>
                                </div>
                            </div>

                            <div className="bg-card-bg p-8 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl transform translate-x-32 -translate-y-32 transition-transform group-hover:scale-150 duration-700"></div>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <p className="text-gray-400 text-sm uppercase font-bold tracking-widest">Faturamento Mensal</p>
                                        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                                            <TrendingUp size={24} />
                                        </div>
                                    </div>
                                    <p className="text-6xl font-display text-white tracking-tight">
                                        R$ {totalBillingMonth.toFixed(2)}
                                    </p>
                                    <p className="text-sm text-blue-400 mt-2 font-medium flex items-center gap-1">
                                        <CheckCircle size={14} /> Somatória acumulada do mês
                                    </p>
                                </div>
                            </div>

                            <div className="bg-card-bg p-8 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl transform translate-x-32 -translate-y-32 transition-transform group-hover:scale-150 duration-700"></div>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <p className="text-gray-400 text-sm uppercase font-bold tracking-widest">Pedidos Realizados</p>
                                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                                            <ShoppingBag size={24} />
                                        </div>
                                    </div>
                                    <p className="text-6xl font-display text-white tracking-tight">
                                        {totalOrdersToday}
                                    </p>
                                    <p className="text-sm text-primary mt-2 font-medium">
                                        Pedidos recebidos hoje (Turno 17h)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-card-bg rounded-2xl p-12 border border-gray-800 text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 opacity-0 hover:opacity-100 transition-opacity duration-1000"></div>
                            <p className="text-gray-500 font-display text-2xl opacity-50">Gráficos Detalhados em Breve</p>
                        </div>
                    </div>
                )}

                {activeTab === 'customers' && (
                    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 relative z-0">
                        <header className="flex justify-between items-end border-b border-gray-800 pb-6 mb-8">
                            <div>
                                <h2 className="text-4xl font-display tracking-wide text-white flex items-center gap-3">
                                    <User className="text-secondary" size={32} />
                                    Clientes
                                </h2>
                                <p className="text-gray-400 mt-2 font-light">Base de clientes cadastrados</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    console.log('Abrindo modal de novo cliente...');
                                    handleOpenCustomerModal();
                                }}
                                className="bg-primary text-white font-bold px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 text-sm"
                            >
                                <User size={16} /> Novo Cliente
                            </button>
                        </header>

                        <div className="bg-card-bg rounded-xl border border-gray-800 shadow-xl overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-400">
                                    <thead className="bg-gray-900 text-gray-200 uppercase font-bold text-xs tracking-wider">
                                        <tr>
                                            <th className="px-6 py-4">Cliente</th>
                                            <th className="px-6 py-4">Telefone</th>
                                            <th className="px-6 py-4">Endereço</th>
                                            <th className="px-6 py-4 text-center">Pedidos</th>
                                            <th className="px-6 py-4 text-right">Total Gasto</th>
                                            <th className="px-6 py-4 text-center">Status</th>
                                            <th className="px-6 py-4 text-right">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {(() => {
                                            // Logic to merge customers from orders and manual entries
                                            const customersMap = orders.reduce((acc, order) => {
                                                if (!acc[order.customerName]) {
                                                    acc[order.customerName] = {
                                                        id: order.id,
                                                        name: order.customerName,
                                                        phone: order.phone || 'N/A',
                                                        address: order.address,
                                                        cep: order.cep || '00000-000',
                                                        totalOrders: 0,
                                                        totalSpent: 0,
                                                        lastOrderDate: order.createdAt,
                                                        isRecurring: order.isRecurringCustomer
                                                    };
                                                }
                                                acc[order.customerName].totalOrders += 1;
                                                acc[order.customerName].totalSpent += order.total;
                                                if (new Date(order.createdAt) > new Date(acc[order.customerName].lastOrderDate)) {
                                                    acc[order.customerName].lastOrderDate = order.createdAt;
                                                }
                                                return acc;
                                            }, {} as Record<string, any>);

                                            // Add manual customers ensuring no duplicates
                                            manualCustomers.forEach(mc => {
                                                if (!customersMap[mc.name]) {
                                                    customersMap[mc.name] = {
                                                        id: mc.id || `manual-${Date.now()}-${Math.random()}`,
                                                        name: mc.name,
                                                        phone: mc.phone,
                                                        address: `${mc.street}, ${mc.number} - ${mc.neighborhood}`,
                                                        cep: mc.cep || '',
                                                        totalOrders: 0,
                                                        totalSpent: 0,
                                                        lastOrderDate: new Date().toISOString(),
                                                        isRecurring: false
                                                    };
                                                }
                                            });

                                            const allCustomers = Object.values(customersMap);

                                            if (allCustomers.length === 0) {
                                                return (
                                                    <tr>
                                                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                                                            Nenhum cliente registrado ainda.
                                                        </td>
                                                    </tr>
                                                );
                                            }

                                            return allCustomers.map((customer: any, idx) => (
                                                <tr key={idx} className="hover:bg-gray-800/50 transition-colors group">
                                                    <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-primary font-bold text-xs border border-gray-700">
                                                            {customer.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        {customer.name}
                                                    </td>
                                                    <td className="px-6 py-4 font-mono text-xs">{customer.phone}</td>
                                                    <td className="px-6 py-4 max-w-xs truncate" title={customer.address}>{customer.address}</td>
                                                    <td className="px-6 py-4 text-center">
                                                        <span className="bg-gray-800 text-white px-2 py-0.5 rounded text-xs font-bold">{customer.totalOrders}</span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right font-mono text-white">R$ {customer.totalSpent.toFixed(2)}</td>
                                                    <td className="px-6 py-4 text-center">
                                                        {customer.isRecurring || customer.totalOrders > 1 ? (
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 uppercase tracking-wide">
                                                                <CheckCircle size={10} /> Fiel
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wide">
                                                                Novo
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        {verifiedCustomers.includes(customer.name) ? (
                                                            <button
                                                                className="text-green-500 hover:text-green-400 transition-colors"
                                                                title="Cliente Verificado"
                                                            >
                                                                <CheckCircle size={20} />
                                                            </button>
                                                        ) : (
                                                            <button
                                                                onClick={() => {
                                                                    handleOpenCustomerModal(customer.name, customer.phone, customer.address, customer.cep);
                                                                }}
                                                                className="text-gray-500 hover:text-primary transition-colors"
                                                                title="Cadastrar Cliente"
                                                            >
                                                                <User size={20} />
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ));
                                        })()}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'delivery' && (
                    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 relative z-0">
                        <header className="flex justify-between items-end border-b border-gray-800 pb-6 mb-8">
                            <div>
                                <h2 className="text-4xl font-display tracking-wide text-white flex items-center gap-3">
                                    <Bike className="text-secondary" size={32} />
                                    Taxas de Entrega
                                </h2>
                                <p className="text-gray-400 mt-2 font-light">Valores por bairro</p>
                            </div>
                        </header>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {deliveryRates.map((rate, idx) => (
                                <div key={idx} className="bg-card-bg p-4 rounded-xl border border-gray-800 flex justify-between items-center hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400">
                                            <MapPin size={16} />
                                        </div>
                                        <span className="text-gray-200 font-medium">{rate.neighborhood}</span>
                                    </div>
                                    <span className={`font-bold ${rate.price === 0 ? 'text-green-500' : 'text-white'}`}>
                                        {rate.price === 0 ? 'Grátis' : `R$ ${rate.price.toFixed(2).replace('.', ',')}`}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 relative z-0">
                        <header className="flex justify-between items-end border-b border-gray-800 pb-6 mb-8">
                            <div>
                                <h2 className="text-4xl font-display tracking-wide text-white flex items-center gap-3">
                                    <Award className="text-secondary" size={32} />
                                    Mais Vendidos
                                </h2>
                                <p className="text-gray-400 mt-2 font-light">Produtos campeões de vendas</p>
                            </div>
                        </header>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Mock Analytics Data - In a real app this would be calculated from all history */}
                            <div className="bg-card-bg rounded-2xl p-8 border border-gray-800 shadow-xl">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <TrendingUp className="text-primary" size={20} /> Top 5 Produtos
                                </h3>
                                <div className="space-y-6">
                                    {topProducts.length === 0 ? (
                                        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                                            <p>Nenhum dado de venda disponível ainda...</p>
                                        </div>
                                    ) : (
                                        topProducts.map((product, idx) => (
                                            <div key={idx} className="relative">
                                                <div className="flex justify-between items-center mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-primary">
                                                            {idx + 1}
                                                        </span>
                                                        <span className="text-gray-200 font-medium">{product.name}</span>
                                                    </div>
                                                    <span className="text-gray-400 text-xs">{product.quantity} vendidos</span>
                                                </div>
                                                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000"
                                                        style={{ width: `${(product.quantity / topProducts[0].quantity) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div className="bg-card-bg rounded-2xl p-8 border border-gray-800 shadow-xl flex flex-col items-center justify-center text-center">
                                <div className="w-40 h-40 bg-gray-800/50 rounded-full flex items-center justify-center mb-6">
                                    <Award size={64} className="text-secondary opacity-50" />
                                </div>
                                <h3 className="text-2xl font-display text-white mb-2">Insights de Vendas</h3>
                                <div className="text-gray-400 max-w-sm space-y-4">
                                    {topProducts.length > 0 ? (
                                        <>
                                            <p>O seu produto campeão de vendas atualmente é o <span className="text-primary font-bold">{topProducts[0].name}</span>.</p>
                                            <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                                                <p className="text-primary font-bold text-lg">R$ {topProducts[0].total.toFixed(2)}</p>
                                                <p className="text-[10px] uppercase tracking-widest font-bold">Gerados apenas com este item</p>
                                            </div>
                                        </>
                                    ) : (
                                        <p>Dados de vendas serão exibidos aqui conforme os pedidos forem recebidos.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'menu' && (
                    <div className="max-w-4xl mx-auto animate-in fade-in duration-500 relative z-0">
                        <header className="flex justify-between items-end border-b border-gray-800 pb-6 mb-8">
                            <div>
                                <h2 className="text-4xl font-display tracking-wide text-white flex items-center gap-3">
                                    <FileText className="text-secondary" size={32} />
                                    Cardápio Digital
                                </h2>
                                <p className="text-gray-400 mt-2 font-light">Visualização do cardápio atual</p>
                            </div>
                        </header>

                        <div className="bg-card-bg rounded-2xl p-4 border border-gray-800 shadow-xl flex justify-center">
                            {/* Placeholder for the user to replace with their actual image path if different */}
                            <img
                                src={cardapioImg}
                                alt="Cardápio Digital Mr. Frango"
                                className="w-full h-auto rounded-xl shadow-lg border border-gray-700"
                            />
                        </div>
                    </div>
                )}
            </main>

            {/* Modal de Detalhes do Pedido */}
            {selectedOrderForDetails && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-card-bg w-full max-w-2xl rounded-3xl border border-gray-800 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        {/* Header do Modal */}
                        <div className="p-6 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-gray-800 flex justify-between items-center">
                            <div>
                                <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
                                    Pedido #{selectedOrderForDetails.id.slice(-4)}
                                </span>
                                <h2 className="text-2xl font-display text-white mt-1">Detalhes do Pedido</h2>
                            </div>
                            <button
                                onClick={() => setSelectedOrderForDetails(null)}
                                className="text-gray-500 hover:text-white p-2 hover:bg-gray-800 rounded-full transition-all"
                            >
                                <CheckCircle size={24} className="rotate-45" />
                            </button>
                        </div>

                        {/* Conteúdo do Modal */}
                        <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh] custom-scrollbar">
                            {/* Seção Cliente */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                        <User size={14} className="text-primary" /> Dados do Cliente
                                    </p>
                                    <p className="text-lg font-bold text-white">{selectedOrderForDetails.customerName}</p>
                                    <p className="text-sm text-gray-400">{selectedOrderForDetails.phone}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                        <MapPin size={14} className="text-primary" /> Endereço de Entrega
                                    </p>
                                    <p className="text-sm text-gray-200 leading-relaxed font-medium">
                                        {selectedOrderForDetails.address}
                                        {selectedOrderForDetails.cep && <span className="block text-gray-500">CEP: {selectedOrderForDetails.cep}</span>}
                                    </p>
                                </div>
                            </div>

                            {/* Itens do Pedido */}
                            <div className="space-y-4">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                    <ShoppingBag size={14} className="text-primary" /> Resumo dos Itens
                                </p>
                                <div className="bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-800/50 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                            <tr>
                                                <th className="px-4 py-3">Qtd</th>
                                                <th className="px-4 py-3">Produto / Tamanho</th>
                                                <th className="px-4 py-3 text-right">Preço</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800">
                                            {selectedOrderForDetails.items.map((item, idx) => (
                                                <tr key={idx} className="text-sm">
                                                    <td className="px-4 py-4 font-bold text-white w-16">
                                                        <span className="bg-gray-800 px-2 py-0.5 rounded text-xs">{item.quantity}x</span>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="text-gray-200 font-medium">
                                                            <div>{item.name}</div>
                                                            {/* MAPEAMENTO DE OPCIONAIS - AJUSTE FINAL */}
                                                            {(item as any).opcionais && (item as any).opcionais.length > 0 && (
                                                                <div className="mt-1 space-y-0.5">
                                                                    {(item as any).opcionais.map((opt: string, oIdx: number) => (
                                                                        <div key={oIdx} className="text-[11px] text-gray-500 leading-tight">
                                                                            • {opt}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                            {/* Observação simples se houver e não estiver nos opcionais */}
                                                            {item.obs && !item.obs.includes('Tamanho:') && (
                                                                <div className="text-[10px] text-gray-400 italic mt-1">
                                                                    Obs: {item.obs}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4 text-right text-gray-300">
                                                        R$ {item.price.toFixed(2)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot className="bg-gray-800/30">
                                            <tr className="border-t border-gray-800">
                                                <td colSpan={2} className="px-4 py-2 text-right font-medium text-gray-500 uppercase text-[10px]">Subtotal</td>
                                                <td className="px-4 py-2 text-right text-sm text-gray-300">
                                                    R$ {(selectedOrderForDetails.subtotal || 0).toFixed(2)}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colSpan={2} className="px-4 py-2 text-right font-medium text-gray-500 uppercase text-[10px]">Taxa de Entrega</td>
                                                <td className="px-4 py-2 text-right text-sm text-gray-300">
                                                    {(() => {
                                                        const fee = (selectedOrderForDetails as any).taxaEntrega ?? selectedOrderForDetails.deliveryFee;
                                                        if (fee !== undefined && fee !== null) {
                                                            return fee === 0 ? <span className="text-green-400 font-bold">Grátis</span> : `R$ ${fee.toFixed(2)}`;
                                                        }
                                                        return <span className="text-gray-500">Não informado</span>;
                                                    })()}
                                                </td>
                                            </tr>
                                            <tr className="border-t border-gray-700 bg-primary/5">
                                                <td colSpan={2} className="px-4 py-4 text-right font-bold text-white uppercase text-xs">Total do Pedido</td>
                                                <td className="px-4 py-4 text-right text-xl font-display text-primary">
                                                    R$ {(selectedOrderForDetails.total || 0).toFixed(2)}
                                                </td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>

                            {/* Detalhes de Pagamento */}
                            <div className="bg-primary/5 rounded-2xl border border-primary/10 p-4 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/20 p-3 rounded-xl">
                                        <CreditCard size={24} className="text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Método de Pagamento</p>
                                        <p className="text-lg font-bold text-white uppercase">{selectedOrderForDetails.paymentMethod}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</p>
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-1 ${selectedOrderForDetails.paymentStatus === 'Pago'
                                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                                        }`}>
                                        {selectedOrderForDetails.paymentStatus === 'Pago' ? 'PAGAMENTO CONFIRMADO' : 'AGUARDANDO PAGAMENTO'}
                                    </span>
                                </div>
                            </div>

                            {selectedOrderForDetails.changeFor && (
                                <div className="bg-yellow-500/5 rounded-2xl border border-yellow-500/10 p-4">
                                    <p className="text-[10px] font-bold text-yellow-600 uppercase tracking-widest">Observação de Troco</p>
                                    <p className="text-sm text-yellow-200 mt-1">
                                        O cliente solicitou troco para: <span className="font-bold">R$ {selectedOrderForDetails.changeFor}</span>
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Footer do Modal */}
                        <div className="p-6 border-t border-gray-800 bg-gray-900/50 flex justify-end">
                            <button
                                onClick={() => setSelectedOrderForDetails(null)}
                                className="bg-gray-800 hover:bg-gray-700 text-white font-bold px-8 py-3 rounded-xl transition-all"
                            >
                                Fechar Detalhes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Cadastro de Cliente - Movido para a raiz para evitar conflitos de sobreposição */}
            <CustomerRegistrationModal
                isOpen={isCustomerModalOpen}
                onClose={() => setIsCustomerModalOpen(false)}
                initialData={currentCustomerData}
                onSave={handleSaveCustomer}
            />
        </div>
    );
};

export default Dashboard;
