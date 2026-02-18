export const BUSINESS_HOURS = {
    0: { open: '18:00', close: '23:00' }, // Domingo
    1: { open: '18:00', close: '23:00' }, // Segunda
    2: { open: '18:00', close: '23:00' }, // Terça
    3: { open: '18:00', close: '23:00' }, // Quarta
    4: { open: '18:00', close: '23:30' }, // Quinta
    5: { open: '18:00', close: '23:30' }, // Sexta
    6: null, // Sábado (Fechado)
};

export function isStoreOpen() {
    const now = new Date();
    const day = now.getDay();
    const hours = BUSINESS_HOURS[day];

    if (!hours) return false;

    const [openH, openM] = hours.open.split(':').map(Number);
    const [closeH, closeM] = hours.close.split(':').map(Number);

    const currentTime = now.getHours() * 60 + now.getMinutes();
    const openTime = openH * 60 + openM;
    const closeTime = closeH * 60 + closeM;

    return currentTime >= openTime && currentTime < closeTime;
}
