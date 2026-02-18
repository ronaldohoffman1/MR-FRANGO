// Native fetch in Node 18+

const API_URL = 'https://mr-frango-production-1285.up.railway.app/api/pedidos';

const createOrder = (i) => ({
    id: `TEST-SOM-${Math.floor(Math.random() * 100000)}`,
    customerName: `Teste de Som #${i}`,
    phone: "99999-9999",
    address: "Rua de Teste, 123 - Centro",
    neighborhood: "Centro",
    cep: "31000-000",
    items: [
        {
            name: "Frango de Teste",
            quantity: 1,
            price: 15.00,
            obs: "Sem cebola"
        }
    ],
    total: 15.00,
    paymentMethod: "Dinheiro",
    paymentStatus: "Pendente",
    changeFor: "",
    status: "pending",
    createdAt: new Date().toISOString()
});

async function sendOrder(i) {
    try {
        console.log(`Enviando pedido ${i}...`);
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(createOrder(i))
        });

        if (response.ok) {
            console.log(`Pedido ${i} enviado com sucesso!`);
        } else {
            console.error(`Erro ao enviar pedido ${i}: ${response.status} ${response.statusText}`);
            const text = await response.text();
            console.error(text);
        }
    } catch (error) {
        console.error(`Falha na requisição do pedido ${i}:`, error.message);
    }
}

async function run() {
    console.log("Iniciando teste de som com 3 pedidos...");

    await sendOrder(1);

    await new Promise(r => setTimeout(r, 3000)); // Espera 3 segundos
    await sendOrder(2);

    await new Promise(r => setTimeout(r, 3000)); // Espera 3 segundos
    await sendOrder(3);

    console.log("Teste finalizado.");
}

run();
