import React from 'react';
import { ShoppingCart, Search, Menu as MenuIcon } from 'lucide-react';
import logoImgLocal from '../assets/logo MR FRANGO.png';

const Header = ({
  cartCount,
  onCartClick,
  onShowHours,
  onShowAddress,
  onShowDelivery,
  onScrollToContact
}) => {
  return (
    <header style={styles.header}>
      <div className="container" style={styles.headerInner}>
        <div style={styles.logoContainer}>
          <img
            src={logoImgLocal}
            alt="Mr. Frango Logo"
            style={styles.logoImg}
            className="logo-img"
          />
          <span style={styles.logoText} className="logo-text">MR. FRANGO</span>
        </div>

        <nav style={styles.desktopNav} className="desktop-nav">
          <button onClick={onScrollToContact} style={styles.navLink}>Contatos</button>
          <button onClick={onShowHours} style={styles.navLink}>Horário</button>
          <button onClick={onShowAddress} style={styles.navLink}>Endereço</button>
          <button onClick={onShowDelivery} style={styles.navLink}>Entregas</button>
        </nav>

        <div style={styles.actions}>
          <div style={styles.contactInfo}>
            <span style={styles.contactLabel}>PEDIDOS:</span>
            <a href="tel:3125383638" style={styles.contactNumber}>(31) 2538-3638</a>
          </div>
          <button style={styles.cartButton} onClick={onCartClick} aria-label="Cart">
            <ShoppingCart size={22} color="#000" />
            {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
          </button>
        </div>
      </div>

      <div className="container header-nav-mobile" style={styles.mobileNav}>
        <button onClick={onScrollToContact} style={styles.navLink}>Contatos</button>
        <button onClick={onShowHours} style={styles.navLink}>Horário</button>
        <button onClick={onShowAddress} style={styles.navLink}>Endereço</button>
        <button onClick={onShowDelivery} style={styles.navLink}>Entregas</button>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .logo-text {
            display: none !important;
          }
          .logo-img {
            height: 40px !important;
          }
        }
        @media (min-width: 769px) {
           .header-nav-mobile {
             display: none !important;
           }
        }
        @media (max-width: 768px) {
           .desktop-nav {
             display: none !important;
           }
        }
      `}</style>
    </header >
  );
};

const styles = {
  header: {
    padding: '0.8rem 0',
    backgroundColor: 'rgba(26, 15, 10, 0.95)',
    backdropFilter: 'blur(10px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: '2px solid var(--primary)',
  },
  headerInner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  logoImg: {
    height: '50px',
    width: 'auto',
  },
  logoText: {
    fontSize: '2rem',
    fontWeight: '800',
    letterSpacing: '1px',
    color: 'var(--primary)',
    textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
    display: 'none', // Hide text on small screens if logo is present
    fontFamily: 'inherit',
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginRight: '0.5rem',
  },
  contactLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    fontWeight: '700',
    fontFamily: "'Montserrat', sans-serif",
  },
  contactNumber: {
    fontSize: '1rem',
    color: 'var(--primary)',
    fontWeight: '700',
    textDecoration: 'none',
    fontFamily: "'Bebas Neue', sans-serif",
    letterSpacing: '1px',
  },
  actions: {
    display: 'flex',
    gap: '0.8rem',
    alignItems: 'center',
  },
  cartButton: {
    background: 'var(--primary)',
    padding: '0.6rem 0.8rem',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)',
  },
  badge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: '#fff',
    color: '#000',
    fontSize: '0.75rem',
    fontWeight: '800',
    padding: '2px 7px',
    borderRadius: '50%',
    border: '2px solid var(--primary)',
    boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
  },
  desktopNav: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  mobileNav: {
    display: 'flex',
    gap: '0.5rem',
    overflowX: 'auto',
    padding: '0.5rem 0',
    marginTop: '0.5rem',
    scrollbarWidth: 'none',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  navLink: {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: '#fff',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap',
    fontFamily: "'Montserrat', sans-serif",
  }
};

export default Header;

