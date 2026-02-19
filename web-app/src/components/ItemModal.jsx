import React, { useState } from 'react';
import { X, Minus, Plus, ChevronRight } from 'lucide-react';

const SAUCE_OPTIONS = [
    { id: 'alho', name: 'Alho', price: 4.00 },
    { id: 'barbecue', name: 'Barbecue', price: 4.00 },
    { id: 'mostarda', name: 'Mostarda e Mel', price: 4.00 },
    { id: 'pimenta', name: 'Pimenta', price: 4.00 },
    { id: 'tartaro', name: 'Tártaro', price: 4.00 },
];

const ItemModal = ({ item, onClose, onAddToCart }) => {
    const [selectedSize, setSelectedSize] = useState(item.sizes ? item.sizes[0] : null);
    const [quantity, setQuantity] = useState(1);
    const [selectedSauces, setSelectedSauces] = useState([]);
    const [freeSauce, setFreeSauce] = useState(null);

    if (!item) return null;

    const saucesTotal = selectedSauces.reduce((acc, s) => acc + s.price, 0);
    const totalPrice = ((selectedSize ? selectedSize.price : item.price) + saucesTotal) * quantity;

    const toggleSauce = (sauce) => {
        if (selectedSauces.find(s => s.id === sauce.id)) {
            setSelectedSauces(prev => prev.filter(s => s.id !== sauce.id));
        } else {
            setSelectedSauces(prev => [...prev, sauce]);
        }
    };

    const handleAdd = () => {
        const basePrice = (selectedSize ? selectedSize.price : item.price) + saucesTotal;
        onAddToCart({
            ...item,
            selectedSize,
            quantity,
            selectedSauces,
            freeSauce: selectedSize?.id === 'g' ? freeSauce : null,
            unitPrice: basePrice,
            totalPrice: basePrice * quantity
        });
        onClose();
    };

    return (
        <div style={styles.overlay}>
            <div className="fade-in" style={styles.modal}>
                <button style={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div style={styles.content}>
                    <div style={styles.imageHeader}>
                        <img src={item.image} alt={item.name} style={styles.image} />
                    </div>

                    <div style={styles.info}>
                        <h2 style={styles.title}>{item.name}</h2>
                        <p style={styles.description}>{item.description}</p>

                        {item.sizes && (
                            <div style={styles.section}>
                                <h4 style={styles.sectionTitle}>Escolha o Tamanho</h4>
                                <div style={styles.options}>
                                    {item.sizes.map(size => (
                                        <button
                                            key={size.id}
                                            onClick={() => setSelectedSize(size)}
                                            style={{
                                                ...styles.optionBtn,
                                                ...(selectedSize?.id === size.id ? styles.optionBtnActive : {})
                                            }}
                                        >
                                            <span>{size.label}</span>
                                            <span>R$ {size.price.toFixed(2)}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {selectedSize?.id === 'g' && (
                            <div style={styles.section}>
                                <h4 style={styles.sectionTitle}>Escolha seu Molho Grátis</h4>
                                <div style={styles.options}>
                                    {SAUCE_OPTIONS.map(sauce => (
                                        <button
                                            key={`free-${sauce.id}`}
                                            onClick={() => setFreeSauce(sauce)}
                                            style={{
                                                ...styles.optionBtn,
                                                ...(freeSauce?.id === sauce.id ? styles.optionBtnActive : {})
                                            }}
                                        >
                                            <span>{sauce.name}</span>
                                            <span>Grátis</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div style={styles.section}>
                            <h4 style={styles.sectionTitle}>Adicionais</h4>
                            <div style={styles.options}>
                                {SAUCE_OPTIONS.map(sauce => (
                                    <button
                                        key={sauce.id}
                                        onClick={() => toggleSauce(sauce)}
                                        style={{
                                            ...styles.extraBtn,
                                            ...(selectedSauces.find(s => s.id === sauce.id) ? styles.extraBtnActive : {})
                                        }}
                                    >
                                        <span>{sauce.name}</span>
                                        <span>+ R$ {sauce.price.toFixed(2).replace('.', ',')}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div style={styles.footer}>
                    <div style={styles.quantity}>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setQuantity(prev => Math.max(1, prev - 1));
                            }}
                            style={styles.qBtn}
                        >
                            <Minus size={24} strokeWidth={3.5} style={{ pointerEvents: 'none' }} />
                        </button>
                        <span style={styles.qText}>{quantity}</span>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setQuantity(prev => prev + 1);
                            }}
                            style={styles.qBtn}
                        >
                            <Plus size={24} strokeWidth={3.5} style={{ pointerEvents: 'none' }} />
                        </button>
                    </div>
                    <button style={styles.addBtn} onClick={handleAdd}>
                        <span>Adicionar ao Carrinho</span>
                        <div style={styles.priceContainer}>
                            <ChevronRight size={18} />
                            <span>R$ {totalPrice.toFixed(2)}</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.85)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(5px)',
    },
    modal: {
        background: '#121212',
        width: '95%',
        maxWidth: '500px',
        borderRadius: '32px',
        overflow: 'hidden',
        position: 'relative',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
    },
    closeBtn: {
        position: 'absolute',
        top: '1.5rem',
        right: '1.5rem',
        background: 'rgba(255,255,255,0.1)',
        color: '#fff',
        borderRadius: '100px',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    content: {
        overflowY: 'auto',
        flex: 1,
    },
    imageHeader: {
        width: '100%',
        height: '250px',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    info: {
        padding: '1.5rem',
    },
    title: {
        fontSize: '1.8rem',
        marginBottom: '0.5rem',
    },
    description: {
        color: 'var(--text-muted)',
        fontSize: '1rem',
        marginBottom: '2rem',
    },
    section: {
        marginBottom: '2rem',
    },
    sectionTitle: {
        fontSize: '1.1rem',
        fontWeight: '600',
        marginBottom: '1rem',
        color: 'var(--secondary)',
    },
    options: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.8rem',
    },
    optionBtn: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem',
        background: 'var(--glass)',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
        color: '#fff',
        fontSize: '1rem',
        fontWeight: '500',
    },
    optionBtnActive: {
        border: '2px solid var(--primary)',
        background: 'rgba(255, 77, 0, 0.1)',
    },
    extraBtn: {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem',
        background: 'var(--glass)',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
        color: '#fff',
    },
    extraBtnActive: {
        border: '2px solid var(--accent)',
        background: 'rgba(34, 197, 94, 0.1)',
    },
    footer: {
        padding: '1.5rem',
        borderTop: '1px solid var(--glass-border)',
        display: 'flex',
        gap: '1rem',
        background: '#121212',
    },
    quantity: {
        display: 'flex',
        alignItems: 'center',
        background: 'var(--glass)',
        borderRadius: '16px',
        padding: '0.5rem',
    },
    qBtn: {
        background: 'transparent',
        color: '#fff',
        padding: '0.5rem',
    },
    qText: {
        padding: '0 1rem',
        fontWeight: '700',
        fontSize: '1.2rem',
    },
    addBtn: {
        flex: 1,
        background: 'var(--primary)',
        color: '#fff',
        borderRadius: '16px',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 1.5rem',
        boxShadow: '0 10px 25px rgba(255, 77, 0, 0.4)',
    },
    priceContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    }
};

export default ItemModal;
