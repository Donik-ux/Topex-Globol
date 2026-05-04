import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Users, BookOpen, FileText, TrendingUp, Calendar, ClipboardList } from 'lucide-react';
import { fetchDashboard } from '../../features/admin/adminSlice';
import Spinner from '../../components/ui/Spinner';

const StatBox = ({ icon: Icon, label, value, color }) => (
  <motion.div
    variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
    className="rounded-xl p-5 flex items-center gap-4"
    style={{ background: '#161b22', border: '1px solid #21262d' }}
  >
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: `${color}15` }}
    >
      <Icon size={18} style={{ color }} />
    </div>
    <div>
      <p className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: '#6e7681' }}>{label}</p>
      <p className="text-2xl font-bold font-mono" style={{ color: '#e6edf3' }}>
        {value ?? <span style={{ color: '#484f58' }}>—</span>}
      </p>
    </div>
  </motion.div>
);

const STATUS_COLOR = {
  yangi:           '#58a6ff',
  qabul_qilindi:   '#3fb950',
  rad_etildi:      '#f85149',
  ko_rib_chiqilmoqda: '#d29922',
};

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { dashboard, loading } = useSelector((s) => s.admin);

  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);

  if (loading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;

  const stats = dashboard?.stats || {};
  const recentUsers = dashboard?.recentUsers || [];
  const recentApplications = dashboard?.recentApplications || [];

  return (
    <>
      <Helmet><title>Dashboard – TOPEX Admin</title></Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>~/admin/</span>
            <span className="font-mono text-base font-semibold" style={{ color: '#3fb950' }}>dashboard</span>
          </div>
          <p className="font-mono text-xs" style={{ color: '#484f58' }}>platform ko'rinishi va statistika</p>
        </div>

        {/* Stats */}
        <motion.div
          initial="hidden" animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          className="grid grid-cols-2 xl:grid-cols-4 gap-4"
        >
          <StatBox icon={Users}         label="Foydalanuvchilar" value={stats.totalUsers}        color="#58a6ff" />
          <StatBox icon={BookOpen}      label="Kurslar"          value={stats.totalCourses}       color="#3fb950" />
          <StatBox icon={FileText}      label="Maqolalar"        value={stats.totalArticles}      color="#bc8cff" />
          <StatBox icon={ClipboardList} label="Yangi arizalar"   value={stats.newApplications}    color="#d29922" />
        </motion.div>

        {/* Secondary stats row */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ background: '#0d2e1a', border: '1px solid #238636' }}
          >
            <TrendingUp size={16} style={{ color: '#3fb950' }} />
            <div>
              <p className="font-mono text-[10px]" style={{ color: '#3fb950' }}>Jami yozilishlar</p>
              <p className="font-mono text-lg font-bold" style={{ color: '#e6edf3' }}>{stats.totalEnrollments ?? '—'}</p>
            </div>
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ background: '#0d1e36', border: '1px solid #1f4068' }}
          >
            <ClipboardList size={16} style={{ color: '#58a6ff' }} />
            <div>
              <p className="font-mono text-[10px]" style={{ color: '#58a6ff' }}>Jami arizalar</p>
              <p className="font-mono text-lg font-bold" style={{ color: '#e6edf3' }}>{stats.totalApplications ?? '—'}</p>
            </div>
          </motion.div>
        </div>

        {/* Tables row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {/* Recent users */}
          <div className="glass-card overflow-hidden">
            <div className="px-5 py-3.5 flex items-center gap-2" style={{ borderBottom: '1px solid #21262d' }}>
              <Users size={13} style={{ color: '#6e7681' }} />
              <span className="font-mono text-xs font-semibold" style={{ color: '#8b949e' }}>so'nggi foydalanuvchilar</span>
            </div>
            <div className="p-2">
              {recentUsers.map((u) => (
                <div
                  key={u._id}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors"
                  style={{ cursor: 'default' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#0d1117')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                    style={{ background: '#1a3a2a', color: '#3fb950' }}
                  >
                    {u.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: '#e6edf3' }}>{u.name}</p>
                    <p className="font-mono text-[10px] truncate" style={{ color: '#6e7681' }}>{u.email}</p>
                  </div>
                  <span className="font-mono text-[9px]" style={{ color: '#484f58' }}>
                    {new Date(u.createdAt).toLocaleDateString('uz-UZ')}
                  </span>
                </div>
              ))}
              {recentUsers.length === 0 && (
                <p className="text-center py-6 font-mono text-xs" style={{ color: '#484f58' }}>ma'lumot yo'q</p>
              )}
            </div>
          </div>

          {/* Recent applications */}
          <div className="glass-card overflow-hidden">
            <div className="px-5 py-3.5 flex items-center gap-2" style={{ borderBottom: '1px solid #21262d' }}>
              <Calendar size={13} style={{ color: '#6e7681' }} />
              <span className="font-mono text-xs font-semibold" style={{ color: '#8b949e' }}>so'nggi arizalar</span>
            </div>
            <div className="p-2">
              {recentApplications.map((app) => {
                const statusKey = app.status?.replace(/'/g, '_').replace(/\s/g, '_');
                const statusColor = STATUS_COLOR[statusKey] || STATUS_COLOR[app.status] || '#8b949e';
                return (
                  <div
                    key={app._id}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors"
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#0d1117')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                      style={{ background: '#0d1e36', color: '#58a6ff' }}
                    >
                      {app.fullName?.[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: '#e6edf3' }}>{app.fullName}</p>
                      <p className="font-mono text-[10px]" style={{ color: '#6e7681' }}>
                        {app.phone} · {app.grade}-sinf
                      </p>
                    </div>
                    <span
                      className="font-mono text-[9px] px-1.5 py-0.5 rounded flex-shrink-0"
                      style={{ color: statusColor, background: `${statusColor}15`, border: `1px solid ${statusColor}30` }}
                    >
                      {app.status}
                    </span>
                  </div>
                );
              })}
              {recentApplications.length === 0 && (
                <p className="text-center py-6 font-mono text-xs" style={{ color: '#484f58' }}>ma'lumot yo'q</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
