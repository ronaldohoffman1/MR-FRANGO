import React from 'react';
import { Plus, Drumstick, Utensils, Droplets, Pizza, Soup, Coffee, ShoppingCart } from 'lucide-react';
import logoMenuLocal from '../assets/logo MR FRANGO.png';

const MenuList = ({ onSelectProduct }) => {
    // Grouping items by category for the rustic layout
    const categories = {
        baldes: {
            title: 'BALDES',
            subtitle: '(Frango Crocante)',
            icon: <Drumstick className="rustic-icon" />,
            items: [
                { id: 1, name: 'Balde P (7 pedaços)', price: 44.99, desc: 'Serve 2 pessoas' },
                { id: 2, name: 'Balde M (12 pedaços)', price: 74.99, desc: 'Rende 3 a 4 pessoas' },
                { id: 3, name: 'Balde G (18 pedaços)', price: 89.99, desc: 'GANHE 1 MOLHO' },
                { id: 4, name: 'Balde Misto', price: 83.49, desc: '6 coxinhas e 6 tulipas' },
                { id: 5, name: 'Balde Sobrecoxa', price: 78.49, desc: '12 pedaços' },
                { id: 16, name: 'Tulipa (Balde P)', price: 58.99, desc: '12 unidades' },
                { id: 17, name: 'Coxinha da asa', price: 48.99, desc: '10 unidades' },
            ]
        },
        acompanhamentos: {
            title: 'ACOMPANHAMENTOS',
            icon: <Soup className="rustic-icon" />,
            items: [
                { id: 13, name: 'Arroz Branco', price: 17.99 },
                { id: 14, name: 'Arroz com Alho', price: 23.99 },
            ]
        },
        molhos: {
            title: 'MOLHOS',
            subtitle: '(R$ 4,00 cada)',
            icon: <Droplets className="rustic-icon" />,
            items: [
                { id: 30, name: 'Pimenta', price: 4.00 },
                { id: 31, name: 'Alho', price: 4.00 },
                { id: 32, name: 'Mostarda e Mel', price: 4.00 },
                { id: 33, name: 'Barbecue', price: 4.00 },
                { id: 34, name: 'Tártaro', price: 4.00 },
            ]
        },
        porcoes: {
            title: 'PORÇÕES',
            icon: <Pizza className="rustic-icon" />,
            items: [
                { id: 7, name: 'Filezinho de Frango', price: 47.99 },
                { id: 8, name: 'Filé de Tilápia', price: 74.99 },
                { id: 4, name: 'Batata Frita Simples', price: 25.99 },
                { id: 9, name: 'Batata Frita com Bacon', price: 28.99 },
                { id: 10, name: 'Batata com Cheddar e Bacon', price: 34.99 },
                { id: 11, name: 'Mix Batata e Mandioquinha', price: 29.99 },
                { id: 12, name: 'Mandioquinha Frita', price: 28.99 },
                { id: 5, name: 'Anel de Cebola', price: 28.99 },
            ]
        },
        bebidas: {
            title: 'BEBIDAS',
            icon: <Coffee className="rustic-icon" />,
            items: [
                { id: 18, name: 'Coca-Cola 2L', price: 15.00 },
                { id: 19, name: 'Guaraná 2L', price: 15.00 },
                { id: 20, name: 'Fanta Laranja 2L', price: 15.00 },
                { id: 21, name: 'Coca-Cola Lata', price: 8.00 },
                { id: 22, name: 'Guaraná Lata', price: 8.00 },
                { id: 23, name: 'Fanta Laranja Lata', price: 8.00 },
            ]
        }
    };

    const MenuItem = ({ item }) => (
        <div
            className="menu-item-row"
            style={styles.itemRow}
            onClick={() => onSelectProduct(item)}
        >
            <div style={styles.itemInfo}>
                <span style={styles.itemName}>{item.name.toUpperCase()}</span>
                {item.desc && <span style={styles.itemDesc}> ({item.desc})</span>}
            </div>
            <div style={styles.dottedLine}></div>
            <div style={styles.itemPrice}>
                {item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </div>
        </div>
    );

    const MenuSection = ({ section }) => (
        <div style={styles.section}>
            <div style={styles.sectionHeader}>
                {section.icon}
                <div style={styles.sectionTitleContainer}>
                    <h2 style={styles.sectionTitle}>{section.title}</h2>
                    {section.subtitle && <span style={styles.sectionSubtitle}>{section.subtitle}</span>}
                </div>
            </div>
            <div style={styles.sectionContent}>
                {section.items.map((item) => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );

    return (
        <div className="container" style={styles.container}>
            <div className="rustic-container fade-in">
                <div style={styles.mainHeader}>
                    <img
                        src={logoMenuLocal}
                        alt="Mr. Frango Logo"
                        style={styles.menuLogo}
                    />
                    <h1 style={styles.mainTitle}>CARDÁPIO DIGITAL</h1>
                </div>

                <div className="menu-grid" style={styles.grid}>
                    {/* Column 1 */}
                    <div className="menu-column" style={styles.column}>
                        <MenuSection section={categories.baldes} />
                        <MenuSection section={categories.acompanhamentos} />
                        <MenuSection section={categories.molhos} />
                    </div>

                    {/* Column 2 */}
                    <div className="menu-column" style={styles.column}>
                        <MenuSection section={categories.porcoes} />
                        <MenuSection section={categories.bebidas} />
                    </div>
                </div>
            </div>

            <style>{`
                .menu-item-row {
                    transition: all 0.2s ease;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 4px;
                }
                .menu-item-row:hover {
                    background: rgba(255, 215, 0, 0.1);
                    transform: translateX(5px);
                }
                .rustic-icon {
                    color: var(--primary);
                    width: 32px;
                    height: 32px;
                }
                @media (max-width: 900px) {
                    .menu-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
};

const styles = {
    container: {
        padding: '2rem 1rem',
        marginTop: '-50px', // Pull up to overlap hero slightly
        position: 'relative',
        zIndex: 10,
    },
    mainHeader: {
        textAlign: 'center',
        marginBottom: '2rem',
        borderBottom: '2px solid rgba(255, 215, 0, 0.2)',
        paddingBottom: '1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
    },
    menuLogo: {
        height: '100px',
        width: 'auto',
    },
    mainTitle: {
        fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
        color: 'var(--primary)',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        margin: 0,
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
    },
    column: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
    },
    section: {
        marginBottom: '1rem',
    },
    sectionHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1rem',
    },
    sectionTitleContainer: {
        display: 'flex',
        flexDirection: 'column',
    },
    sectionTitle: {
        fontSize: '1.8rem',
        color: 'var(--primary)',
        lineHeight: '1',
    },
    sectionSubtitle: {
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        fontStyle: 'italic',
        fontFamily: 'Montserrat, sans-serif',
        marginTop: '2px',
    },
    itemRow: {
        display: 'flex',
        alignItems: 'baseline',
        gap: '10px',
        marginBottom: '8px',
    },
    itemInfo: {
        flexShrink: 0,
    },
    itemName: {
        fontSize: '1rem',
        fontWeight: '600',
        color: '#fff',
    },
    itemDesc: {
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
    },
    dottedLine: {
        flexGrow: 1,
        borderBottom: '1px dotted rgba(255, 255, 255, 0.3)',
        marginBottom: '4px',
    },
    itemPrice: {
        flexShrink: 0,
        fontWeight: '700',
        color: 'var(--primary)',
        fontFamily: 'Montserrat, sans-serif',
    }
};

export default MenuList;

