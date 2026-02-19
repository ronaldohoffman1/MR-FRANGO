import React, { useState } from 'react';
import Header from '../components/Header';
import OriginalMenuList from '../components/OriginalMenu';
import ItemModal from '../components/ItemModal';
import Cart from '../components/Cart';
import BusinessHoursModal from '../components/BusinessHoursModal';
import AddressModal from '../components/AddressModal';
import DeliveryRatesModal from '../components/DeliveryRatesModal';
import CheckoutModal from '../components/CheckoutModal';
import { Instagram, MessageCircle, Clock } from 'lucide-react';
import { isStoreOpen } from '../utils/storeStatus';
import ifoodLogo from '../assets/ifood.png';

function Home() {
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

    const updateCartItemQuantity = (index, delta) => {
        setCart(prevCart => {
            const newCart = [...prevCart];
            const item = newCart[index];
            if (!item) return prevCart;

            const newQty = (item.quantity || 1) + delta;
            if (newQty < 1) return prevCart;

            const unitPrice = item.unitPrice || (item.totalPrice / item.quantity);
            newCart[index] = {
                ...item,
                quantity: newQty,
                totalPrice: unitPrice * newQty
            };
            return newCart;
        });
    };

    const totalCartValue = cart.reduce((acc, item) => acc + (Number(item.totalPrice) || 0), 0);

    return (
        <div className="home-page">
            <Header
                cartCount={cart.length}
                onCartClick={() => setIsCartOpen(true)}
                onShowHours={() => setIsHoursOpen(true)}
                onShowAddress={() => setIsAddressOpen(true)}
                onShowDelivery={() => setIsDeliveryOpen(true)}
                onScrollToContact={() => document.getElementById('contato').scrollIntoView({ behavior: 'smooth' })}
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
                    <h1 style={styles.heroTitle}>O Melhor Frango Frito da Cidade!</h1>
                    <p style={styles.heroSubtitle}>Sabor incomparável, crocância de verdade. Escolha seu balde e aproveite.</p>

                    <div style={styles.heroActions}>
                        <a
                            href="https://www.ifood.com.br/delivery/belo-horizonte-mg/mr-frango-frango-no-balde-sao-bernardo/bb1dbc92-62ba-4459-81bc-fbf059180613"
                            target="_blank"
                            rel="noreferrer"
                            style={styles.ifoodButtonHero}
                        >
                            <img
                                src={ifoodLogo}
                                alt="iFood"
                                style={styles.ifoodLogo}
                            />
                            <span>Peça pelo iFood</span>
                        </a>
                    </div>
                </div>
            </div>

            <OriginalMenuList
                onSelectProduct={setSelectedProduct}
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
            />

            <footer style={styles.footer} id="contato">

                <div className="container">
                    <h2 style={styles.footerTitle}>Faça seu pedido diretamente no whatsapp</h2>
                    <div style={styles.contactsGrid}>
                        <a href="tel:3125383638" target="_blank" rel="noreferrer" style={styles.contactCard}>
                            <MessageCircle size={32} color="#22C55E" />
                            <div>
                                <h3 style={styles.contactLabel}>Telefone</h3>
                                <p style={styles.contactValue}>(31) 2538-3638</p>
                            </div>
                        </a>

                        <a href="https://www.instagram.com/mrfrango_frango_no_balde/" target="_blank" rel="noreferrer" style={styles.contactCard}>
                            <Instagram size={32} color="#E4405F" />
                            <div>
                                <h3 style={styles.contactLabel}>Instagram</h3>
                                <p style={styles.contactValue}>@mrfrango_frango_no_balde</p>
                            </div>
                        </a>

                        <a href="https://www.ifood.com.br/delivery/belo-horizonte-mg/mr-frango-frango-no-balde-sao-bernardo/bb1dbc92-62ba-4459-81bc-fbf059180613" target="_blank" rel="noreferrer" style={styles.contactCard}>
                            <img src={ifoodLogo} alt="iFood" style={{ height: '24px' }} />
                            <div>
                                <h3 style={styles.contactLabel}>iFood</h3>
                                <p style={styles.contactValue}>Peça pelo iFood</p>
                            </div>
                        </a>
                    </div>
                    <p style={styles.copyright}>© 2026 Mr Frango - Todos os direitos reservados</p>
                    <p style={{ ...styles.copyright, marginTop: '10px', opacity: 1, fontSize: '0.9rem' }}>Site desenvolvido por Ronaldo Hoffman (31) 92006-8814</p>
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
        height: '450px',
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(15, 15, 15, 1)), url("https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
    },
    heroContent: {
        padding: '0 1rem',
    },
    heroTitle: {
        fontSize: 'clamp(2.5rem, 8vw, 4rem)',
        marginBottom: '1rem',
        lineHeight: '1.1',
        fontWeight: '900',
        color: '#fff',
        textShadow: '0 4px 10px rgba(0,0,0,0.5)',
    },
    heroSubtitle: {
        fontSize: '1.2rem',
        color: 'rgba(255,255,255,0.8)',
        maxWidth: '600px',
        margin: '0 auto',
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
    },
    footer: {
        padding: '4rem 0',
        background: 'var(--bg-dark)',
        borderTop: '1px solid var(--glass-border)',
        marginTop: '4rem',
    },
    footerTitle: {
        textAlign: 'center',
        marginBottom: '2.5rem',
        fontSize: '2rem',
    },
    contactsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem',
    },
    contactCard: {
        background: 'var(--glass)',
        border: '1px solid var(--glass-border)',
        padding: '1.5rem',
        borderRadius: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '1.2rem',
        textDecoration: 'none',
        color: '#fff',
        transition: 'transform 0.3s ease',
    },
    contactLabel: {
        fontSize: '0.9rem',
        color: 'var(--text-muted)',
        fontWeight: '400',
        fontFamily: "'Montserrat', sans-serif",
    },
    contactValue: {
        fontSize: '1.1rem',
        fontWeight: '700',
    },
    copyright: {
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
    },
    heroActions: {
        marginTop: '2.5rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
    },
    ifoodButtonHero: {
        background: '#b91c1c',
        color: '#fff',
        padding: '1rem 2rem',
        borderRadius: '100px',
        fontSize: '1.1rem',
        fontWeight: '700',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        transition: 'all 0.3s ease',
        boxShadow: '0 10px 25px rgba(185, 28, 28, 0.4)',
        border: 'none',
    },
    ifoodLogo: {
        height: '32px',
    },
};

export default Home;
