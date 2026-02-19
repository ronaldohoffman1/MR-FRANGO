import React, { useState } from 'react';
import { X, Bike, Search } from 'lucide-react';

import { deliveryRates as rates } from '../utils/deliveryData';

const DeliveryRatesModal = ({ isOpen, onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');

    if (!isOpen) return null;


    const filteredRates = rates.filter(rate =>
        rate.neighborhood.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={styles.overlay}>
            <div className="fade-in" style={styles.modal}>
                <div style={styles.header}>
                    <div style={styles.headerTitle}>
                        <Bike size={24} color="var(--primary)" />
                        <h2 style={{ marginLeft: '0.8rem' }}>Taxas de Entrega</h2>
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}><X size={24} /></button>
                </div>

                <div style={styles.searchBox}>
                    <Search size={18} style={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Buscar bairro..."
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div style={styles.content}>
                    <div style={styles.list}>
                        {filteredRates.length > 0 ? filteredRates.map((item, index) => (
                            <div key={index} style={styles.row}>
                                <span style={styles.neighborhood}>{item.neighborhood}</span>
                                <span style={styles.price}>
                                    {item.price === 0 ? (
                                        <span style={{ color: '#22C55E' }}>Grátis</span>
                                    ) : (
                                        `R$ ${item.price.toFixed(2).replace('.', ',')}`
                                    )}
                                </span>
                            </div>
                        )) : (
                            <p style={styles.noResult}>Bairro não encontrado.</p>
                        )}
                    </div>
                </div>

                <div style={styles.footer}>
                    <button style={styles.closeActionBtn} onClick={onClose}>Fechar</button>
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
        zIndex: 3000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(5px)',
    },
    modal: {
        background: '#121212',
        width: '90%',
        maxWidth: '450px',
        height: '80vh',
        maxHeight: '700px',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid var(--glass-border)',
        display: 'flex',
        flexDirection: 'column',
    },
    header: {
        padding: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--glass-border)',
        flexShrink: 0,
    },
    headerTitle: {
        display: 'flex',
        alignItems: 'center',
    },
    closeBtn: {
        background: 'transparent',
        color: '#fff',
    },
    searchBox: {
        padding: '1rem 1.5rem',
        position: 'relative',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
    },
    searchIcon: {
        position: 'absolute',
        left: '2.2rem',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-muted)',
    },
    searchInput: {
        width: '100%',
        padding: '0.8rem 1rem 0.8rem 2.8rem',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        color: '#fff',
        fontSize: '0.95rem',
        outline: 'none',
    },
    content: {
        flex: 1,
        overflowY: 'auto',
        padding: '0 1.5rem',
    },
    list: {
        paddingBottom: '1rem',
    },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '1rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
    },
    neighborhood: {
        fontWeight: '500',
        color: 'rgba(255,255,255,0.9)',
    },
    price: {
        fontWeight: '700',
        fontSize: '0.95rem',
    },
    noResult: {
        textAlign: 'center',
        padding: '2rem',
        color: 'var(--text-muted)',
    },
    footer: {
        padding: '1rem 1.5rem 1.5rem',
        textAlign: 'center',
        flexShrink: 0,
        background: 'linear-gradient(to top, #121212 80%, transparent)',
    },
    closeActionBtn: {
        width: '100%',
        padding: '0.8rem',
        background: 'var(--glass)',
        color: '#fff',
        borderRadius: '12px',
        fontWeight: '700',
        border: '1px solid var(--glass-border)',
    }
};

export default DeliveryRatesModal;
