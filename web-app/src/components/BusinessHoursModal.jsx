import React from 'react';
import { X, Clock } from 'lucide-react';

const BusinessHoursModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const hours = [
        { day: 'Segunda-feira', time: '18:00 às 23:00' },
        { day: 'Terça-feira', time: '18:00 às 23:00' },
        { day: 'Quarta-feira', time: '18:00 às 23:00' },
        { day: 'Quinta-feira', time: '18:00 às 23:30' },
        { day: 'Sexta-feira', time: '18:00 às 23:30' },
        { day: 'Sábado', time: '00:00 às 00:00', closed: true },
        { day: 'Domingo', time: '18:00 às 23:00' },
    ];

    return (
        <div style={styles.overlay}>
            <div className="fade-in" style={styles.modal}>
                <div style={styles.header}>
                    <div style={styles.headerTitle}>
                        <Clock size={24} color="var(--primary)" />
                        <h2 style={{ marginLeft: '0.8rem' }}>Horário de Funcionamento</h2>
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}><X size={24} /></button>
                </div>

                <div style={styles.content}>
                    {hours.map((item, index) => (
                        <div key={index} style={styles.row}>
                            <span style={styles.day}>{item.day}</span>
                            <span style={{
                                ...styles.time,
                                color: item.closed ? '#ff4444' : 'var(--text-main)'
                            }}>
                                {item.closed ? 'Fechado' : item.time}
                            </span>
                        </div>
                    ))}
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
        padding: '1.5rem',
    },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '0.8rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
    },
    day: {
        fontWeight: '600',
        color: 'var(--text-muted)',
    },
    time: {
        fontWeight: '700',
        fontSize: '0.95rem',
    },
    footer: {
        padding: '1rem 1.5rem 1.5rem',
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

export default BusinessHoursModal;
