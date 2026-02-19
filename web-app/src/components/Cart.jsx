import React from 'react';
import { ShoppingBag, X, Trash2, Send, Minus, Plus } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onRemove, onCheckout, onUpdateQuantity }) => {
    const total = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

    if (!isOpen) return null;

    return (
        <div style={styles.overlay}>
            <div className="fade-in" style={styles.drawer}>
                <div style={styles.header}>
                    <div style={styles.headerTitle}>
                        <ShoppingBag size={24} color="var(--primary)" />
                        <h2 style={{ marginLeft: '0.8rem' }}>Meu Carrinho</h2>
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}><X size={24} /></button>
                </div>

                <div style={styles.itemsList}>
                    {cartItems.length === 0 ? (
                        <div style={styles.empty}>
                            <p>Seu carrinho está vazio :(</p>
                            <button onClick={onClose} style={styles.continueBtn}>Começar a Comprar</button>
                        </div>
                    ) : (
                        cartItems.map((item, idx) => (
                            <div key={idx} style={styles.item}>
                                <div style={styles.itemInfo}>
                                    <div style={styles.nameRow}>
                                        <div style={styles.quantityControl}>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    console.log('Botão de diminuir clicado no index:', idx);
                                                    onUpdateQuantity(idx, -1);
                                                }}
                                                style={{
                                                    ...styles.qBtnMini,
                                                    opacity: item.quantity <= 1 ? 0.3 : 1,
                                                }}
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={20} strokeWidth={4} style={{ pointerEvents: 'none' }} />
                                            </button>
                                            <span style={styles.qTextMini}>{item.quantity}</span>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    console.log('Botão de aumentar clicado no index:', idx);
                                                    onUpdateQuantity(idx, 1);
                                                }}
                                                style={styles.qBtnMini}
                                            >
                                                <Plus size={20} strokeWidth={4} style={{ pointerEvents: 'none' }} />
                                            </button>
                                        </div>
                                        <p style={styles.itemName}>{item.name}</p>
                                    </div>
                                    <div style={styles.itemSub}>
                                        <p>{item.selectedSize?.label}</p>
                                        {item.freeSauce && (
                                            <p style={styles.additionText}>• Molho Grátis: {item.freeSauce.name}</p>
                                        )}
                                        {item.selectedSauces && item.selectedSauces.length > 0 && (
                                            <p style={styles.additionText}>
                                                • Adicionais: {item.selectedSauces.map(s => s.name).join(', ')}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div style={styles.itemActions}>
                                    <span style={styles.itemPrice}>R$ {item.totalPrice.toFixed(2)}</span>
                                    <button onClick={() => onRemove(idx)} style={styles.removeBtn}><Trash2 size={18} /></button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div style={styles.footer}>
                        <div style={styles.summary}>
                            <span style={styles.summaryText}>Total do Pedido</span>
                            <span style={styles.summaryPrice}>R$ {total.toFixed(2)}</span>
                        </div>
                        <button style={styles.checkoutBtn} onClick={onCheckout}>
                            <span>Ir para o Pagamento</span>
                            <Send size={20} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        zIndex: 2000,
        display: 'flex',
        justifyContent: 'flex-end',
    },
    drawer: {
        width: '100%',
        maxWidth: '450px',
        background: '#121212',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
    },
    header: {
        padding: '2rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--glass-border)',
    },
    headerTitle: {
        display: 'flex',
        alignItems: 'center',
    },
    closeBtn: {
        background: 'transparent',
        color: '#fff',
    },
    itemsList: {
        flex: 1,
        padding: '1.5rem',
        overflowY: 'auto',
    },
    empty: {
        textAlign: 'center',
        marginTop: '4rem',
        color: 'var(--text-muted)',
    },
    continueBtn: {
        marginTop: '1.5rem',
        background: 'var(--primary)',
        color: '#fff',
        padding: '0.8rem 2rem',
        borderRadius: '1.5rem',
        fontWeight: '600',
    },
    item: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 0',
        borderBottom: '1px solid var(--glass-border)',
    },
    itemInfo: {
        flex: 1,
    },
    nameRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        marginBottom: '0.3rem',
    },
    quantityControl: {
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '12px',
        padding: '3px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        gap: '2px',
        userSelect: 'none',
        position: 'relative',
        zIndex: 50,
    },
    qBtnMini: {
        background: 'var(--primary)',
        color: '#fff',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '38px',
        height: '38px',
        borderRadius: '10px',
        cursor: 'pointer',
        transition: 'transform 0.1s ease, background 0.2s',
        boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
        padding: 0,
        margin: 0,
        pointerEvents: 'auto',
    },
    qTextMini: {
        fontSize: '1.4rem',
        fontWeight: '900',
        color: '#fff',
        padding: '0 10px',
        minWidth: '34px',
        textAlign: 'center',
        fontFamily: "'Bebas Neue', sans-serif",
    },
    itemName: {
        fontWeight: '600',
        fontSize: '1.05rem',
    },
    itemSub: {
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        marginTop: '0.2rem',
        marginLeft: '0.2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    additionText: {
        fontSize: '0.8rem',
        color: '#4ade80', // Verde vibrante para destacar os adicionais
        fontWeight: '500',
    },
    itemActions: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    itemPrice: {
        fontWeight: '700',
        color: 'var(--secondary)',
    },
    removeBtn: {
        background: 'transparent',
        color: '#ff4444',
    },
    footer: {
        padding: '2rem 1.5rem',
        borderTop: '1px solid var(--glass-border)',
        background: '#161616',
    },
    summary: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
    },
    summaryText: {
        fontSize: '1.1rem',
        fontWeight: '500',
        color: 'var(--text-muted)',
    },
    summaryPrice: {
        fontSize: '1.4rem',
        fontWeight: '800',
        color: '#fff',
    },
    checkoutBtn: {
        width: '100%',
        padding: '1.2rem',
        background: 'var(--accent)',
        color: '#fff',
        borderRadius: '20px',
        fontWeight: '700',
        fontSize: '1.1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.8rem',
        boxShadow: '0 8px 20px rgba(34, 197, 94, 0.3)',
    }
};

export default Cart;
