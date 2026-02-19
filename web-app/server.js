import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import { Server } from 'socket.io';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

// MIDDLEWARE JSON (ESSENCIAL: DEVE VIR ANTES DAS ROTAS)
app.use(express.json());

// Configuração do Socket.io
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Permite conexões de qualquer origem (necessário para o app desktop em dev/prod)
        methods: ["GET", "POST"]
    }
});

// Porta dinâmica do Railway ou fallback para 3000
const PORT = process.env.PORT || 3000;

// CONTROLE DE STATUS DA LOJA (PARTE 1 DO PEDIDO)
let isStoreOpen = true; // Valor inicial (pode ser ajustado via POST)

// ROTA GET: Verifica o status (Usada pelo Web-App)
app.get('/api/status', (req, res) => {
    res.json({ isOpen: isStoreOpen });
});

// ROTA POST: Atualiza o status (Usada pelo Desktop App)
app.post('/api/status', (req, res) => {
    const { isOpen } = req.body;
    if (typeof isOpen !== 'boolean') {
        return res.status(400).json({ error: 'Campo "isOpen" deve ser booleano.' });
    }
    isStoreOpen = isOpen;
    console.log(`STATUS DA LOJA ALTERADO PARA: ${isStoreOpen ? 'ABERTA' : 'FECHADA'}`);

    // Notifica todos os clientes conectados (Opcional, mas recomendado)
    io.emit('store_status_changed', { isOpen: isStoreOpen });

    res.json({ success: true, isOpen: isStoreOpen });
});

// Middleware para servir os arquivos estáticos da pasta 'dist'
app.use(express.static(path.join(__dirname, 'dist')));

// Rota de teste para simular um novo pedido (útil para desenvolvimento)
app.get('/testar-pedido', (req, res) => {
    const pedidoDeTeste = {
        id: "ORD-" + Math.floor(Math.random() * 10000),
        customerName: "Cliente Teste " + Math.floor(Math.random() * 100),
        address: "Rua Exemplo, 123 - Bairro Centro",
        items: [
            { name: "Frango Assado Completo", quantity: 1, price: 45.00 },
            { name: "Coca-Cola 2L", quantity: 1, price: 12.00 }
        ],
        paymentMethod: "Pix",
        paymentStatus: "Pago",
        isRecurringCustomer: Math.random() > 0.5,
        total: 57.00,
        createdAt: new Date().toISOString(),
        status: 'pending'
    };

    // Emite o evento 'novo-pedido' para todos os clientes conectados (incluindo o app desktop)
    io.emit('novo-pedido', pedidoDeTeste);

    res.json({
        message: 'Pedido de teste enviado com sucesso!',
        pedido: pedidoDeTeste
    });
});

// Middleware para decodificar JSON (necessário para o POST)
app.use(express.json());

// Rota para receber novos pedidos do Frontend
app.post('/api/pedidos', (req, res) => {
    const novoPedido = req.body;

    // TRAVA DE SEGURANÇA (LOJA FECHADA)
    if (!isStoreOpen) {
        console.log('Tentativa de pedido bloqueada: LOJA FECHADA');
        return res.status(403).json({
            success: false,
            error: 'Desculpe, a loja está fechada no momento.'
        });
    }

    // Garante alguns campos essenciais se não vierem
    if (!novoPedido.id) novoPedido.id = "ORD-" + Date.now().toString().slice(-6);
    if (!novoPedido.status) novoPedido.status = 'pending';
    if (!novoPedido.createdAt) novoPedido.createdAt = new Date().toISOString();

    // GARANTIA DE CAMPOS DO MODELO (SOLICITADO)
    // 1. Garante que taxaEntrega existe (fallback para deliveryFee ou 0)
    if (novoPedido.taxaEntrega === undefined) {
        novoPedido.taxaEntrega = novoPedido.deliveryFee || 0;
    }

    // 2. Garante que cada item tenha array de opcionais
    if (novoPedido.items && Array.isArray(novoPedido.items)) {
        novoPedido.items = novoPedido.items.map(item => ({
            ...item,
            opcionais: item.opcionais || [] // Schema exige array de strings
        }));
    }

    console.log('Novo pedido recebido via API:', novoPedido);

    // Emite para o Desktop App
    io.emit('novo-pedido', novoPedido);

    res.status(201).json({
        success: true,
        message: 'Pedido recebido com sucesso!',
        orderId: novoPedido.id
    });
});

// Eventos do Socket.io
io.on('connection', (socket) => {
    console.log('Cliente conectado ao Socket.io:', socket.id);

    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });

    // Listener para atualização de status vinda do Dashboard
    socket.on('atualizar-status', (data) => {
        console.log('Atualização de status recebida:', data);
        // Aqui você adicionaria a lógica para atualizar o banco de dados
        // e notificar outros clientes se necessário
        io.emit('status-atualizado', data);
    });
});

// Rota para o React Router (SPA) - deve ser a última rota
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Inicialização usando httpServer em vez de app.listen
httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor Socket.io rodando em http://0.0.0.0:${PORT}`);
    console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
});
