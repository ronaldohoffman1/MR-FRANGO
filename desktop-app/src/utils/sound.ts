import notificationUrl from '../assets/notification.mp3';
import storeToggleUrl from '../assets/store-toggle.mp3';

export const playNotification = () => {
    playSound(notificationUrl, 'notification.mp3');
};

export const playStoreToggle = () => {
    playSound(storeToggleUrl, 'store-toggle.mp3');
};

const playSound = (url: string, fallbackPath: string) => {
    try {
        console.log('Tentando tocar som:', url);
        const audio = new Audio(url);
        audio.volume = 1.0;

        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log('Som tocado com sucesso!');
                })
                .catch(error => {
                    console.error('Erro ao tocar som:', error);
                    // Fallback para caminho relativo
                    console.log(`Tentando fallback para ./${fallbackPath}`);
                    new Audio(`./${fallbackPath}`).play().catch(e => console.error('Erro no fallback:', e));
                });
        }
    } catch (e) {
        console.error('Erro crítico no playSound:', e);
    }
};
