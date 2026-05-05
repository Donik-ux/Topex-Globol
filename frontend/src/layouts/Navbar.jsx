import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, User, LogOut, Shield, Phone, ChevronDown } from 'lucide-react';
import { logout, selectUser, selectIsAuthenticated } from '../features/auth/authSlice';
import api from '../services/api';

const LANGS = [
  { code: 'uz', label: "O'Z" },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const dispatch    = useDispatch();
  const navigate    = useNavigate();
  const user        = useSelector(selectUser);
  const isAuth      = useSelector(selectIsAuthenticated);
  const [open,   setOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [uMenu,  setUMenu]  = useState(false);
  const [siteSettings, setSiteSettings] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    api.get('/settings').then(r => { if (r.data.data) setSiteSettings(r.data.data); }).catch(() => {});
  }, []);

  const navPhone   = siteSettings?.phone   || '+998 90 989 84 47';
  const navAddress = siteSettings?.address || "Toshkent, Chilonzor tumani, Cho'pon ota ko'chasi 39-uy";

  const handleLogout = () => {
    dispatch(logout()); navigate('/');
    setUMenu(false); setOpen(false);
  };

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  const links = [
    { to: '/',        label: t('nav.home') },
    { to: '/courses', label: t('nav.courses') },
    { to: '/blog',    label: 'Videolar' },
    { to: '/gallery', label: "Galereya" },
  ];

  return (
    <>
      {/* Top strip */}
      <div className="bg-navy text-white/75 text-xs py-2 hidden md:block">
        <div className="wrap flex items-center justify-between">
          <span>{navAddress}</span>
          <div className="flex items-center gap-5">
            <a href={`tel:${navPhone.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 hover:text-coral transition-colors font-medium">
              <Phone size={11} /> {navPhone}
            </a>
            <div className="flex items-center gap-0.5">
              {LANGS.map(({ code, label }) => (
                <button key={code}
                  onClick={() => { i18n.changeLanguage(code); localStorage.setItem('topex_lang', code); }}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    i18n.language === code ? 'text-coral' : 'text-white/50 hover:text-white'
                  }`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-card border-b border-gray-100' : 'bg-white'
      }`}>
        <div className="wrap">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <Link to="/" className="flex items-center group">
              <img
                src="/assets/logos/topex-logo.png"
                alt="Topex"
                className="h-9 object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-medium text-[13px] transition-all ${
                      isActive ? 'text-blue bg-blue-faint font-semibold' : 'text-navy/65 hover:text-navy hover:bg-gray-50'
                    }`
                  }>
                  {label}
                </NavLink>
              ))}
            </div>

            {/* Desktop right */}
            <div className="hidden md:flex items-center gap-3">
              {isAuth ? (
                <div className="relative">
                  <button onClick={() => setUMenu(v => !v)}
                    className="flex items-center gap-2 border border-gray-200 rounded-xl
                               px-3 py-2 hover:border-blue/40 hover:bg-gray-50 transition-all">
                    <div className="w-7 h-7 rounded-full bg-navy flex items-center justify-center
                                    text-white font-bold text-sm overflow-hidden">
                      {user?.avatar
                        ? <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                        : user?.name?.[0]}
                    </div>
                    <span className="text-navy text-sm font-medium max-w-[90px] truncate">{user?.name}</span>
                    <ChevronDown size={13} className="text-gray-400" />
                  </button>
                  <AnimatePresence>
                    {uMenu && (
                      <motion.div
                        initial={{ opacity:0, y:6, scale:0.97 }}
                        animate={{ opacity:1, y:0, scale:1 }}
                        exit={{ opacity:0, y:6, scale:0.97 }}
                        transition={{ duration:0.15 }}
                        className="absolute right-0 mt-2 w-52 bg-white border border-gray-100
                                   rounded-2xl shadow-lg py-1.5 overflow-hidden"
                      >
                        <Link to="/profile" onClick={() => setUMenu(false)}
                          className="flex items-center gap-2 px-4 py-2.5 text-navy/65
                                     hover:text-blue hover:bg-gray-50 text-sm transition-colors">
                          <User size={14} /> {t('nav.profile')}
                        </Link>
                        {isAdmin && (
                          <Link to="/admin" onClick={() => setUMenu(false)}
                            className="flex items-center gap-2 px-4 py-2.5 text-navy/65
                                       hover:text-blue hover:bg-gray-50 text-sm transition-colors">
                            <Shield size={14} /> {t('nav.admin')}
                          </Link>
                        )}
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <button onClick={handleLogout}
                            className="flex items-center gap-2 w-full px-4 py-2.5
                                       text-red-500 hover:bg-red-50 text-sm transition-colors">
                            <LogOut size={14} /> {t('nav.logout')}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost text-[13px]">{t('nav.login')}</Link>
                  <Link to="/register" className="btn-coral text-[13px] py-2.5 px-5">{t('nav.register')}</Link>
                </>
              )}
            </div>

            {/* Burger */}
            <button className="md:hidden p-2 rounded-lg text-navy hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(v => !v)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height:0, opacity:0 }}
              animate={{ height:'auto', opacity:1 }}
              exit={{ height:0, opacity:0 }}
              transition={{ duration:0.22 }}
              className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="wrap py-4 space-y-1">
                {links.map(({ to, label }) => (
                  <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive ? 'text-blue bg-blue-faint' : 'text-navy/65 hover:text-navy hover:bg-gray-50'
                      }`
                    }>
                    {label}
                  </NavLink>
                ))}
                <div className="border-t border-gray-100 pt-3 mt-3">
                  {isAuth ? (
                    <>
                      <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-navy/65 hover:text-blue rounded-xl hover:bg-gray-50 text-sm">
                        <User size={14} /> {t('nav.profile')}
                      </Link>
                      {isAdmin && (
                        <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-navy/65 hover:text-blue rounded-xl hover:bg-gray-50 text-sm">
                          <Shield size={14} /> {t('nav.admin')}
                        </Link>
                      )}
                      <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-xl text-sm">
                        <LogOut size={14} /> {t('nav.logout')}
                      </button>
                    </>
                  ) : (
                    <div className="flex gap-3 px-1">
                      <Link to="/login" onClick={() => setOpen(false)} className="btn-outline flex-1 text-sm py-2.5">{t('nav.login')}</Link>
                      <Link to="/register" onClick={() => setOpen(false)} className="btn-coral flex-1 text-sm py-2.5">{t('nav.register')}</Link>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-0.5 px-4 pt-3">
                  {LANGS.map(({ code, label }) => (
                    <button key={code}
                      onClick={() => { i18n.changeLanguage(code); localStorage.setItem('topex_lang', code); setOpen(false); }}
                      className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
                        i18n.language === code ? 'text-blue font-bold' : 'text-navy/50 hover:text-navy'
                      }`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
