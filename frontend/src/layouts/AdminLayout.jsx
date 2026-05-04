import { useState, useEffect } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard, Users, BookOpen, FileText,
  LogOut, ClipboardList, ChevronRight, Menu, X, Terminal,
  Image, Star, HelpCircle, Award, Settings,
} from 'lucide-react';
import { logout, selectUser } from '../features/auth/authSlice';

const SECTIONS = [
  {
    label: 'TIZIM',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true, cmd: 'dashboard' },
    ],
  },
  {
    label: "MA'LUMOTLAR",
    items: [
      { to: '/admin/users',        label: 'Foydalanuvchilar', icon: Users,         cmd: 'users'        },
      { to: '/admin/applications', label: 'Arizalar',         icon: ClipboardList, cmd: 'applications' },
    ],
  },
  {
    label: 'KONTENT',
    items: [
      { to: '/admin/courses',      label: 'Kurslar',    icon: BookOpen,    cmd: 'courses'      },
      { to: '/admin/blog',         label: 'Blog',       icon: FileText,    cmd: 'blog'         },
      { to: '/admin/gallery',      label: 'Galereya',   icon: Image,       cmd: 'gallery'      },
      { to: '/admin/testimonials', label: 'Sharhlar',   icon: Star,        cmd: 'testimonials' },
      { to: '/admin/faq',          label: 'FAQ',        icon: HelpCircle,  cmd: 'faq'          },
      { to: '/admin/scholarships', label: 'Grantlar',   icon: Award,       cmd: 'scholarships' },
    ],
  },
  {
    label: 'SOZLAMALAR',
    items: [
      { to: '/admin/settings', label: 'Sayt Sozlamalari', icon: Settings, cmd: 'settings' },
    ],
  },
];

const Clock = () => {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="font-mono text-[11px]" style={{ color: '#6e7681' }}>
      {time.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
  );
};

const AdminLayout = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(selectUser);
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const pathSegment = location.pathname.replace('/admin', '').replace('/', '') || 'dashboard';

  return (
    <div className="min-h-screen flex font-sans" style={{ background: '#0a0e14' }}>

      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col flex-shrink-0 transition-all duration-300"
        style={{
          width: collapsed ? 56 : 220,
          background: '#0d1117',
          borderRight: '1px solid #21262d',
        }}
      >
        {/* Titlebar */}
        <div
          className="flex items-center justify-between px-3 py-3 flex-shrink-0"
          style={{ borderBottom: '1px solid #21262d', minHeight: 52 }}
        >
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2 min-w-0">
              <div
                className="w-6 h-6 flex items-center justify-center rounded flex-shrink-0"
                style={{ background: '#3fb950', color: '#0a0e14' }}
              >
                <Terminal size={13} />
              </div>
              <span className="font-mono text-xs font-semibold truncate" style={{ color: '#e6edf3' }}>
                topex-e
              </span>
            </Link>
          )}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="p-1 rounded transition-colors flex-shrink-0"
            style={{ color: '#6e7681' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#e6edf3')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#6e7681')}
          >
            {collapsed ? <Menu size={15} /> : <X size={15} />}
          </button>
        </div>

        {/* Breadcrumb path */}
        {!collapsed && (
          <div className="px-3 py-2 flex-shrink-0" style={{ borderBottom: '1px solid #21262d' }}>
            <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>
              ~/admin/
              <span style={{ color: '#3fb950' }}>{pathSegment}</span>
            </span>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 scrollbar-hide">
          {SECTIONS.map((section, si) => (
            <div key={si} className="mb-3">
              {!collapsed && (
                <div
                  className="px-3 pb-1.5 font-mono text-[9px] tracking-widest select-none"
                  style={{ color: '#484f58' }}
                >
                  {section.label}
                </div>
              )}
              {section.items.map(({ to, label, icon: Icon, end, cmd }, idx) => {
                const isLast = idx === section.items.length - 1;
                const prefix = collapsed ? '' : isLast ? '└─' : '├─';
                return (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    title={collapsed ? label : undefined}
                    className="flex items-center gap-2 mx-2 my-0.5 px-2 py-2 rounded-md text-xs font-medium transition-all duration-150 group"
                    style={({ isActive }) => ({
                      background: isActive ? '#0d2e1a' : 'transparent',
                      color: isActive ? '#3fb950' : '#8b949e',
                    })}
                    onMouseEnter={(e) => {
                      if (!e.currentTarget.classList.contains('active-link')) {
                        e.currentTarget.style.background = '#161b22';
                        e.currentTarget.style.color = '#c9d1d9';
                      }
                    }}
                    onMouseLeave={(e) => {
                      const active = e.currentTarget.getAttribute('data-active') === 'true';
                      if (!active) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = '#8b949e';
                      }
                    }}
                  >
                    {({ isActive }) => (
                      <>
                        {collapsed ? (
                          <Icon size={16} style={{ color: isActive ? '#3fb950' : '#6e7681', flexShrink: 0 }} />
                        ) : (
                          <>
                            <span className="font-mono text-[9px] w-4 flex-shrink-0" style={{ color: '#484f58' }}>
                              {isActive ? '▶' : prefix}
                            </span>
                            <Icon size={13} style={{ color: isActive ? '#3fb950' : '#6e7681', flexShrink: 0 }} />
                            <span className="truncate font-mono text-[11px]">{cmd}</span>
                            {isActive && (
                              <ChevronRight size={10} className="ml-auto flex-shrink-0" style={{ color: '#3fb950' }} />
                            )}
                          </>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User status bar */}
        <div className="flex-shrink-0 p-2" style={{ borderTop: '1px solid #21262d' }}>
          {collapsed ? (
            <div className="flex flex-col items-center gap-2 py-1">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono"
                style={{ background: '#1a3a2a', color: '#3fb950' }}
              >
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 rounded transition-colors"
                style={{ color: '#6e7681' }}
                title="Chiqish"
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f85149')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#6e7681')}
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 px-2 py-1.5 rounded" style={{ background: '#161b22' }}>
                <span style={{ color: '#3fb950', fontSize: 8 }}>●</span>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[10px] truncate" style={{ color: '#e6edf3' }}>
                    {user?.name}
                  </p>
                  <p className="font-mono text-[9px] truncate" style={{ color: '#6e7681' }}>
                    {user?.role?.toLowerCase()}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full px-2 py-1.5 rounded text-[11px] font-mono transition-colors"
                style={{ color: '#6e7681' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#f85149'; e.currentTarget.style.background = 'rgba(248,81,73,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
              >
                <LogOut size={12} />
                chiqish
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Topbar */}
        <header
          className="flex items-center justify-between px-6 flex-shrink-0"
          style={{
            height: 52,
            background: '#0d1117',
            borderBottom: '1px solid #21262d',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px]" style={{ color: '#484f58' }}>
              topex@admin
            </span>
            <span style={{ color: '#484f58', fontSize: 10 }}>:</span>
            <span className="font-mono text-[11px]" style={{ color: '#8b949e' }}>
              ~/admin/
            </span>
            <span className="font-mono text-[11px]" style={{ color: '#3fb950' }}>
              {pathSegment}
            </span>
            <span className="font-mono text-[11px]" style={{ color: '#3fb950' }}>
              $
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Clock />
            <Link
              to="/"
              className="font-mono text-[10px] px-2 py-1 rounded transition-colors"
              style={{ color: '#6e7681', border: '1px solid #21262d' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#e6edf3'; e.currentTarget.style.borderColor = '#8b949e'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.borderColor = '#21262d'; }}
            >
              ← sayt
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>

        {/* Status bar */}
        <footer
          className="flex items-center justify-between px-6 flex-shrink-0"
          style={{
            height: 28,
            background: '#0d1117',
            borderTop: '1px solid #21262d',
          }}
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-[9px]" style={{ color: '#484f58' }}>
              TOPEX-E Admin Panel v1.0
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-[9px] px-2 py-0.5 rounded"
              style={{ background: '#1a3a2a', color: '#3fb950' }}
            >
              {user?.role}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
