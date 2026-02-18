import React from 'react';
import { X, MapPin, ExternalLink } from 'lucide-react';

const AddressModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const address = "Rua Edson Tomás Santos 495, São Bernardo - Belo Horizonte - MG";
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

    return (
        <div style={styles.overlay}>
            <div className="fade-in" style={styles.modal}>
                <div style={styles.header}>
                    <div style={styles.headerTitle}>
                        <MapPin size={24} color="var(--primary)" />
                        <h2 style={{ marginLeft: '0.8rem' }}>Endereço para Retirada</h2>
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}><X size={24} /></button>
                </div>

                <div style={styles.content}>
                    <p style={styles.label}>Nosso endereço:</p>
                    <div style={styles.addressBox}>
                        <p style={styles.addressText}>Rua Edson Tomás Santos 495</p>
                        <p style={styles.addressText}>São Bernardo - Belo Horizonte - MG</p>
                    </div>

                    <a href={googleMapsUrl} target="_blank" rel="noreferrer" style={styles.mapsBtn}>
                        <ExternalLink size={18} style={{ marginRight: '8px' }} />
                        Ver no Google Maps
                    </a>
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
        maxWidth: '400px',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid var(--glass-border)',
    },
    header: {
        padding: '1.5rem',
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
    content: {
        padding: '2rem 1.5rem',
        textAlign: 'center',
    },
    label: {
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        marginBottom: '1rem',
    },
    addressBox: {
        background: 'var(--glass)',
        padding: '1.5rem',
        borderRadius: '16px',
        border: '1px solid var(--glass-border)',
        marginBottom: '1.5rem',
    },
    addressText: {
        fontSize: '1.1rem',
        fontWeight: '600',
        color: '#fff',
        lineHeight: '1.4',
    },
    mapsBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        color: 'var(--primary)',
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '0.95rem',
        transition: 'opacity 0.2s',
    },
    footer: {
        padding: '0 1.5rem 1.5rem',
        textAlign: 'center',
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

export default AddressModal;
