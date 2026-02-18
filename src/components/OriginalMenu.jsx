import React from 'react';
import { Plus } from 'lucide-react';
import bucketImg from '../assets/frango no balde.jpg';
import batataMandiocaImg from '../assets/Batata + mandioquinha.jpg';
import batataCheddarBaconImg from '../assets/Batata Frita com Cheddar e Bacon.jpg';
import cebolaImg from '../assets/anel de cebola.jpg';
import arrozBrancoImg from '../assets/arroz branco.jpg';
import arrozAlhoImg from '../assets/arroz com alho.jpg';
import batataBaconImg from '../assets/batata frita com bacon.jpg';
import batataFritaImg from '../assets/batata frita.jpg';
import filezinhoImg from '../assets/filezinho peito de frango.jpg';
import mandiocaImg from '../assets/mandioca fritas.jpg';
import tilapiaImg from '../assets/tilapias.jpg';
import coca2lImg from '../assets/coca cola 2l.jpg';
import guarana2lImg from '../assets/guarana 2l.jpg';
import fanta2lImg from '../assets/fanta laranja 2l.jpg';
import lataCocaImg from '../assets/lata coca.jpg';
import lataGuaranaImg from '../assets/guarana lata.jpg';
import lataFantaImg from '../assets/lata fanta laranja.jpg';
import molhoAlhoImg from '../assets/molho de alho.jpg';
import molhoBarbecueImg from '../assets/molho de barbeque.jpg';
import molhoPimentaImg from '../assets/molho de pimenta.jpg';
import molhoTartaroImg from '../assets/molho de tartaro.jpg';
import molhoMostardaMelImg from '../assets/molho mostarda e mel.jpg';
import tulipaImg from '../assets/tulipa.jpg';
import coxinhaAsaImg from '../assets/coxinha da asa.jpg';

const MENU_ITEMS = [
    {
        id: 1,
        name: 'Nossos Baldes Famosos',
        description: 'Frango super crocante. O sabor que você já conhece no tamanho que você precisa.',
        price: 44.99,
        customPriceDisplay: 'A partir de R$ 44,99',
        category: 'Baldes',
        image: bucketImg,
        sizes: [
            { id: 'p', label: 'BALDE P (7 pedaços - Serve 2 pessoas)', price: 44.99 },
            { id: 'm', label: 'BALDE M (12 pedaços - Rende 3 a 4 pessoas)', price: 74.99 },
            { id: 'g', label: 'BALDE G (18 pedaços) + GANHE 1 MOLHO', price: 89.99, isFeatured: true },
            { id: 'misto', label: 'BALDE MISTO (6 coxinhas e 6 tulipas)', price: 83.49 },
            { id: 'sobrecoxa', label: 'BALDE SOBRECOXA (12 pedaços)', price: 78.49 },
        ]
    },
    {
        id: 16,
        name: 'Tulipa (Balde P)',
        description: '12 unidades de tulipas suculentas. Serve 2 pessoas.',
        price: 58.99,
        category: 'Baldes',
        image: tulipaImg,
    },
    {
        id: 17,
        name: 'Coxinha da asa',
        description: '10 unidades de coxinhas da asa crocantes. Serve 3 pessoas.',
        price: 48.99,
        category: 'Baldes',
        image: coxinhaAsaImg,
    },
    {
        id: 7,
        name: 'Filezinho peito de frango empanado',
        description: 'Tiras de peito de frango selecionadas, empanadas e fritas na hora.',
        price: 47.99,
        category: 'Porções',
        image: filezinhoImg,
    },
    {
        id: 8,
        name: 'NOVIDADE Porção de filé de tilápia',
        description: 'Filés de tilápia frescos, cortados em iscas e empanados. Serve duas pessoas.',
        price: 74.99,
        category: 'Porções',
        image: tilapiaImg,
        isFeatured: true
    },
    {
        id: 4,
        name: 'Batata Frita Simples',
        description: 'Batatas selecionadas, crocantes por fora e macias por dentro.',
        price: 25.99,
        category: 'Porções',
        image: batataFritaImg,
    },
    {
        id: 9,
        name: 'Batata Frita com Bacon',
        description: 'Porção generosa de batata frita coberta com bacon crocante.',
        price: 28.99,
        category: 'Porções',
        image: batataBaconImg,
    },
    {
        id: 10,
        name: 'Batata Frita com Cheddar e Bacon',
        description: 'O clássico irresistível: batata frita, muito cheddar cremoso e bacon.',
        price: 34.99,
        category: 'Porções',
        image: batataCheddarBaconImg,
        isFeatured: true
    },
    {
        id: 11,
        name: 'BATATA C/ BACON + MANDIOQUINHA',
        description: 'Mix irresistível de batata frita, bacon crocante e mandioquinha.',
        price: 29.99,
        category: 'Porções',
        image: batataMandiocaImg,
    },
    {
        id: 15,
        name: 'Batata + Mandioquinha (Simples)',
        description: 'Mix de batata e mandioquinha frita, crocância dupla.',
        price: 27.99,
        category: 'Porções',
        image: batataMandiocaImg,
    },
    {
        id: 12,
        name: 'Porção De Mandioquinha Frita',
        description: 'Mandioca branca selecionada, frita até ficar douradinha.',
        price: 28.99,
        category: 'Porções',
        image: mandiocaImg,
    },
    {
        id: 5,
        name: 'Anel de cebola',
        description: 'Anéis de cebola empanados crocantes and douradas. Serve 2 pessoas.',
        price: 28.99,
        category: 'Porções',
        image: cebolaImg,
    },
    {
        id: 13,
        name: 'Arroz Branco',
        description: 'Arroz soltinho e fresquinho, o acompanhamento ideal.',
        price: 17.99,
        category: 'Acompanhamentos',
        image: arrozBrancoImg,
    },
    {
        id: 14,
        name: 'Arroz com Alho',
        description: 'Arroz bem temperadinho com alho frito na hora.',
        price: 23.99,
        category: 'Acompanhamentos',
        image: arrozAlhoImg,
        isFeatured: true
    },
    {
        id: 30,
        name: 'spicy sauce',
        description: 'Pimenta',
        price: 4.00,
        category: 'Molhos',
        image: molhoPimentaImg,
    },
    {
        id: 31,
        name: 'Alho',
        description: 'Molho de alho cremoso',
        price: 4.00,
        category: 'Molhos',
        image: molhoAlhoImg,
    },
    {
        id: 32,
        name: 'Mostarda e mel',
        description: 'Mostarda e mel',
        price: 4.00,
        category: 'Molhos',
        image: molhoMostardaMelImg,
    },
    {
        id: 33,
        name: 'Barbecue',
        description: 'Tradicional barbecue defumado',
        price: 4.00,
        category: 'Molhos',
        image: molhoBarbecueImg,
    },
    {
        id: 34,
        name: 'Tártaro',
        description: 'Tártaro',
        price: 4.00,
        category: 'Molhos',
        image: molhoTartaroImg,
    },
    {
        id: 18,
        name: 'Coca-Cola 2 Litros',
        description: 'Geladinha e refrescante, ideal para compartilhar.',
        price: 15.00,
        category: 'Bebidas',
        image: coca2lImg,
    },
    {
        id: 19,
        name: 'Guaraná Antarctica 2 Litros',
        description: 'O sabor original do Brasil em tamanho família.',
        price: 15.00,
        category: 'Bebidas',
        image: guarana2lImg,
    },
    {
        id: 20,
        name: 'Fanta Laranja 2 Litros',
        description: 'Muito mais sabor e diversão para sua refeição.',
        price: 15.00,
        category: 'Bebidas',
        image: fanta2lImg,
    },
    {
        id: 21,
        name: 'Coca-Cola Lata 350ml',
        description: 'Refrescante e geladinha.',
        price: 8.00,
        category: 'Bebidas',
        image: lataCocaImg,
    },
    {
        id: 22,
        name: 'Guaraná Antarctica Lata 350ml',
        description: 'O sabor original do Brasil.',
        price: 8.00,
        category: 'Bebidas',
        image: lataGuaranaImg,
    },
    {
        id: 23,
        name: 'Fanta Laranja Lata 350ml',
        description: 'Sabor intenso de fruta.',
        price: 8.00,
        category: 'Bebidas',
        image: lataFantaImg,
    }
];

const CATEGORIES = ['Baldes', 'Porções', 'Acompanhamentos', 'Molhos', 'Bebidas'];

const OriginalMenuList = ({ onSelectProduct }) => {
    const [activeCategory, setActiveCategory] = React.useState('Baldes');

    return (
        <main className="container" style={styles.main}>
            <div style={styles.categoryNav}>
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        style={{
                            ...styles.categoryBtn,
                            ...(activeCategory === cat ? styles.categoryBtnActive : {})
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div style={styles.grid}>
                {MENU_ITEMS.filter(item => activeCategory === 'Destaques' || item.category === activeCategory).map(item => (
                    <div key={item.id} className="fade-in" style={styles.card} onClick={() => onSelectProduct(item)}>
                        <div style={styles.imageContainer}>
                            {item.image ? (
                                <img src={item.image} alt={item.name} style={styles.image} />
                            ) : (
                                <div style={styles.placeholderImage}>
                                    <span>Mr Frango</span>
                                </div>
                            )}
                            <div style={styles.priceTag}>
                                {item.customPriceDisplay ? item.customPriceDisplay : `R$ ${item.price.toFixed(2).replace('.', ',')}`}
                            </div>
                        </div>
                        <div style={styles.cardContent}>
                            <h3 style={styles.itemName}>{item.name}</h3>
                            <p style={styles.itemDesc}>{item.description}</p>
                            <button style={styles.addButton}>
                                <Plus size={20} />
                                <span>{item.id === 1 ? 'Visualizar' : 'Adicionar'}</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

const styles = {
    main: {
        padding: '2rem 1.5rem',
    },
    categoryNav: {
        display: 'flex',
        gap: '0.8rem',
        overflowX: 'auto',
        paddingBottom: '1.5rem',
        marginBottom: '2rem',
        scrollbarWidth: 'none',
        justifyContent: 'center',
    },
    categoryBtn: {
        padding: '0.6rem 1.2rem',
        borderRadius: '100px',
        background: 'var(--glass)',
        color: 'var(--text-muted)',
        whiteSpace: 'nowrap',
        fontSize: '0.9rem',
        fontWeight: '600',
        border: '1px solid var(--glass-border)',
    },
    categoryBtnActive: {
        background: 'var(--primary)',
        color: 'var(--text-main)',
        border: '1px solid var(--primary)',
        boxShadow: '0 4px 15px rgba(255, 77, 0, 0.3)',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '2rem',
    },
    card: {
        background: 'var(--bg-card)',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid var(--glass-border)',
        transition: 'transform 0.3s ease, border-color 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: '200px',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        background: 'linear-gradient(45deg, #1a1a1a, #2a2a2a)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--primary)',
        fontSize: '1.5rem',
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: '2px',
    },
    priceTag: {
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        background: 'var(--primary)',
        padding: '4px 12px',
        borderRadius: '8px',
        fontWeight: '700',
        fontSize: '0.9rem',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    },
    cardContent: {
        padding: '1.2rem',
    },
    itemName: {
        fontSize: '1.2rem',
        marginBottom: '0.5rem',
    },
    itemDesc: {
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        marginBottom: '1.5rem',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    },
    addButton: {
        width: '100%',
        background: 'var(--glass)',
        color: 'var(--text-main)',
        padding: '0.8rem',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        fontWeight: '600',
        border: '1px solid var(--glass-border)',
    }
};

export default OriginalMenuList;
