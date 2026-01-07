
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Box, BookOpen, LogOut, ShoppingBag, LogIn, FileText, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../index.css';

import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'mr' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: 'var(--color-bg-card)',
      padding: '0.75rem 1rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid rgba(0,0,0,0.05)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'var(--color-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          FA
        </div>
        <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>FarmAssist</span>
      </Link>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {user?.role === 'farmer' && (
          <>
            <NavLink to="/dashboard" icon={<Home size={20} />} label={t('dashboard')} active={isActive('/dashboard')} />
            <NavLink to="/storage" icon={<Box size={20} />} label={t('storage')} active={isActive('/storage')} />
            <NavLink to="/doctor" icon={<Stethoscope size={20} />} label={t('crop_doctor')} active={isActive('/doctor')} />
          </>
        )}

        <NavLink to="/education" icon={<BookOpen size={20} />} label={t('education')} active={isActive('/education')} />

        {(user?.role === 'vendor' || user?.role === 'farmer') && (
          <>
            <NavLink to="/marketplace" icon={<ShoppingBag size={20} />} label={t('marketplace')} active={isActive('/marketplace')} />
            <NavLink to="/transactions" icon={<FileText size={20} />} label={t('transactions')} active={isActive('/transactions')} />
          </>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user ? (
          <>
            <button onClick={toggleLanguage} style={{
              background: 'transparent', border: '1px solid var(--color-primary)',
              borderRadius: '20px', padding: '0.25rem 0.75rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)',
              fontWeight: 600, fontSize: '0.8rem'
            }}>
              <Globe size={16} /> {t('switch_lang')}
            </button>

            <div style={{ fontSize: '0.9rem', textAlign: 'right', display: 'none', '@media(min-width: 768px)': { display: 'block' } }}>
              <div style={{ fontWeight: '600' }}>{user.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{user.role === 'farmer' ? 'Farmer' : 'Vendor'} • {user.location}</div>
            </div>
            <button onClick={handleLogout} className="btn-secondary" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--color-danger)',
              fontWeight: '500',
              padding: '0.5rem',
              border: 'none'
            }}>
              <LogOut size={18} />
              <span>{t('logout')}</span>
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            <LogIn size={18} /> Login
          </Link>
        )}
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label, active }) => (
  <Link to={to} style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
    fontWeight: active ? '600' : '500',
    padding: '0.5rem 0.75rem',
    borderRadius: 'var(--radius-md)',
    backgroundColor: active ? 'rgba(21, 128, 61, 0.1)' : 'transparent',
    transition: 'all 0.2s'
  }}>
    {icon}
    <span>{label}</span>
  </Link>
);

export default Navbar;

