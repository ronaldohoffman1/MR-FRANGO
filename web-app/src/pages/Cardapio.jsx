import React, { useState } from 'react';
import Header from '../components/Header';
import MenuList from '../components/Menu';
import ItemModal from '../components/ItemModal';
import Cart from '../components/Cart';
import BusinessHoursModal from '../components/BusinessHoursModal';
import AddressModal from '../components/AddressModal';
import DeliveryRatesModal from '../components/DeliveryRatesModal';
import CheckoutModal from '../components/CheckoutModal';
import { Instagram, MessageCircle, Clock } from 'lucide-react';
import { isStoreOpen } from '../utils/storeStatus';

function Cardapio() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isHoursOpen, setIsHoursOpen] = useState(false);
    const [isAddressOpen, setIsAddressOpen] = useState(false);
    const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);

    const addToCart = (orderItem) => {
        setCart([...cart, orderItem]);
    };

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const clearCart = () => {
        setCart([]);
    };

    const updateCartItemQuantity = (index, delta) => {
        setCart(prevCart => {
            // Create a completely new reference for the array
            const newCart = [...prevCart];
            const item = newCart[index];

            if (!item) return prevCart;

            const newQty = (item.quantity || 1) + delta;
            if (newQty < 1) return prevCart;

            // Use unitPrice if available, otherwise calculate it
            const unitPrice = item.unitPrice || (item.totalPrice / item.quantity);

            // Create a completely new reference for the object
            newCart[index] = {
                ...item,
                quantity: newQty,
                totalPrice: unitPrice * newQty
            };

            console.log(`Item no índice ${index} atualizado: ${newQty}x`);
            return newCart;
        });
    };

    const totalCartValue = cart.reduce((acc, item) => acc + (Number(item.totalPrice) || 0), 0);

    return (
        <div className="rustic-theme">
            <Header
                cartCount={cart.length}
                onCartClick={() => setIsCartOpen(true)}
            />

            <div style={styles.hero}>
                <div className="container" style={styles.heroContent}>
                    <div style={{
                        ...styles.statusBadge,
                        backgroundColor: isStoreOpen() ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: isStoreOpen() ? '#4ade80' : '#f87171',
                        borderColor: isStoreOpen() ? '#22c55e' : '#ef4444',
                    }}>
                        <Clock size={16} style={{ marginRight: '8px' }} />
                        <span>{isStoreOpen() ? 'ABERTO AGORA' : 'FECHADO'}</span>
                    </div>
                    <h1 style={styles.heroTitle}>O MELHOR FRANGO FRITO DA CIDADE!</h1>
                    <p style={styles.heroSubtitle}>SABOR INCOMPARÁVEL, CROCÂNCIA DE VERDADE. ESCOLHA SEU BALDE E APROVEITE.</p>
                </div>
            </div>

            <MenuList
                onSelectProduct={setSelectedProduct}
                onShowHours={() => setIsHoursOpen(true)}
                onShowAddress={() => setIsAddressOpen(true)}
                onShowDelivery={() => setIsDeliveryOpen(true)}
            />

            {selectedProduct && (
                <ItemModal
                    item={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={addToCart}
                />
            )}

            <Cart
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cart}
                onRemove={removeFromCart}
                onUpdateQuantity={updateCartItemQuantity}
                onCheckout={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                }}
            />

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                cartItems={cart}
                totalItemsPrice={totalCartValue}
                onClearCart={clearCart}
            />

            <footer style={styles.footer} id="contato">

                <div className="container" style={styles.rusticFooter}>
                    <h2 style={styles.footerTitle}>PEDIDOS VIA WHATSAPP</h2>
                    <div style={styles.contactsGrid}>
                        <a href="https://wa.me/553125383638" target="_blank" rel="noreferrer" style={styles.contactCard}>
                            <MessageCircle size={32} color="var(--primary)" />
                            <div>
                                <h3 style={styles.contactLabel}>WhatsApp</h3>
                                <p style={styles.contactValue}>(31) 2538-3638</p>
                            </div>
                        </a>

                        <a href="https://www.instagram.com/mrfrango_frango_no_balde/" target="_blank" rel="noreferrer" style={styles.contactCard}>
                            <Instagram size={32} color="var(--primary)" />
                            <div>
                                <h3 style={styles.contactLabel}>Instagram</h3>
                                <p style={styles.contactValue}>@mrfrango_frango_no_balde</p>
                            </div>
                        </a>
                    </div>
                    <p style={styles.copyright}>© 2026 MR FRANGO - TODOS OS DIREITOS RESERVADOS</p>
                    <p style={{ ...styles.copyright, marginTop: '12px', opacity: 0.9, fontSize: '0.85rem' }}>SITE DESENVOLVIDO POR RONALDO HOFFMAN (31) 92006-8814</p>
                </div>
            </footer>
            <BusinessHoursModal
                isOpen={isHoursOpen}
                onClose={() => setIsHoursOpen(false)}
            />

            <AddressModal
                isOpen={isAddressOpen}
                onClose={() => setIsAddressOpen(false)}
            />

            <DeliveryRatesModal
                isOpen={isDeliveryOpen}
                onClose={() => setIsDeliveryOpen(false)}
            />
        </div>
    );
}

const styles = {
    hero: {
        height: '400px',
        background: 'linear-gradient(rgba(0,0,0,0.4), rgba(26, 15, 10, 1)), url("https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=2070&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        borderBottom: '4px solid var(--primary)',
    },
    heroContent: {
        padding: '0 1rem',
    },
    heroTitle: {
        fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
        marginBottom: '0.5rem',
        lineHeight: '1',
        fontWeight: '400',
        color: 'var(--primary)',
        textShadow: '3px 3px 0px rgba(0,0,0,0.8)',
    },
    heroSubtitle: {
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: '1.5rem',
        color: '#fff',
        maxWidth: '800px',
        margin: '0 auto',
        letterSpacing: '1px',
    },
    statusBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.6rem 1.2rem',
        borderRadius: '100px',
        fontSize: '0.85rem',
        fontWeight: '700',
        letterSpacing: '1px',
        marginBottom: '1.5rem',
        border: '1px solid',
        backdropFilter: 'blur(10px)',
        animation: 'pulse 2s infinite',
        fontFamily: "'Bebas Neue', sans-serif",
    },
    footer: {
        padding: '4rem 0',
        marginTop: '4rem',
    },
    rusticFooter: {
        borderTop: '2px dashed var(--primary)',
        paddingTop: '3rem',
    },
    footerTitle: {
        textAlign: 'center',
        marginBottom: '2.5rem',
        fontSize: '2.5rem',
        color: 'var(--primary)',
    },
    contactsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem',
    },
    contactCard: {
        background: 'rgba(0,0,0,0.4)',
        border: '1px solid var(--glass-border)',
        padding: '1.5rem',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '1.2rem',
        textDecoration: 'none',
        color: '#fff',
        transition: 'transform 0.3s ease',
    },
    contactLabel: {
        fontFamily: "'Montserrat', sans-serif",
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    contactValue: {
        fontSize: '1.2rem',
        fontWeight: '700',
        fontFamily: "'Bebas Neue', sans-serif",
        letterSpacing: '1px',
    },
    copyright: {
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8rem',
        fontFamily: "'Bebas Neue', sans-serif",
        letterSpacing: '1px',
    }
};

export default Cardapio;
