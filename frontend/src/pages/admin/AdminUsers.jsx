import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import { Search, UserCheck, UserX, Trash2, RefreshCw } from 'lucide-react';
import { fetchAdminUsers } from '../../features/admin/adminSlice';
import api from '../../services/api';
import Spinner from '../../components/ui/Spinner';
import { toast } from 'react-toastify';

const ROLE_STYLE = {
  SUPER_ADMIN: { color: '#f85149', bg: '#2d0f0e' },
  ADMIN:       { color: '#d29922', bg: '#2d2000' },
  USER:        { color: '#58a6ff', bg: '#0d1e36' },
};

const RoleBadge = ({ role }) => {
  const s = ROLE_STYLE[role] || { color: '#8b949e', bg: '#21262d' };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px] font-medium"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}30` }}
    >
      {role}
    </span>
  );
};

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { users, usersMeta, loading } = useSelector((s) => s.admin);
  const { user: me } = useSelector((s) => s.auth);
  const [search, setSearch] = useState('');

  const load = (params = {}) => dispatch(fetchAdminUsers(params));

  useEffect(() => { load(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load({ search });
  };

  const handleToggleActive = async (userId) => {
    try {
      await api.patch(`/admin/users/${userId}/toggle-block`);
      load();
      toast.success('Holat yangilandi');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      await api.put(`/admin/users/${userId}`, { role });
      load();
      toast.success('Rol yangilandi');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Foydalanuvchini o'chirmoqchimisiz?")) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      load();
      toast.success("O'chirildi");
    } catch (err) {
      toast.error(err.response?.data?.message || 'Xatolik');
    }
  };

  return (
    <>
      <Helmet><title>Foydalanuvchilar – TOPEX Admin</title></Helmet>

      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>~/admin/</span>
              <span className="font-mono text-sm font-semibold" style={{ color: '#3fb950' }}>users</span>
            </div>
            <p className="font-mono text-xs" style={{ color: '#6e7681' }}>
              {usersMeta?.total ?? users.length} ta foydalanuvchi
            </p>
          </div>
          <button
            onClick={() => load({ search })}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors"
            style={{ background: '#161b22', color: '#8b949e', border: '1px solid #21262d' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#e6edf3')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8b949e')}
          >
            <RefreshCw size={12} />
            yangilash
          </button>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#6e7681' }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-8 font-mono text-[12px]"
              placeholder="ism yoki email bo'yicha qidirish..."
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded font-mono text-xs transition-colors"
            style={{ background: '#1a3a2a', color: '#3fb950', border: '1px solid #238636' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#0d2e1a')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#1a3a2a')}
          >
            qidirish
          </button>
        </form>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : (
          <div className="glass-card overflow-x-auto">
            <table className="tm-table">
              <thead>
                <tr>
                  <th>foydalanuvchi</th>
                  <th>email</th>
                  <th>rol</th>
                  <th>holat</th>
                  <th>qo'shilgan</th>
                  <th>amal</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-md flex items-center justify-center font-mono text-xs font-bold flex-shrink-0"
                          style={{ background: '#1a3a2a', color: '#3fb950' }}
                        >
                          {user.name?.[0]?.toUpperCase()}
                        </div>
                        <span className="font-medium text-[13px]" style={{ color: '#e6edf3' }}>{user.name}</span>
                      </div>
                    </td>
                    <td className="muted font-mono text-[11px]">{user.email}</td>
                    <td><RoleBadge role={user.role} /></td>
                    <td>
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px]"
                        style={{
                          background: user.isActive ? '#0d2e1a' : '#21262d',
                          color: user.isActive ? '#3fb950' : '#6e7681',
                          border: `1px solid ${user.isActive ? '#23863630' : '#30363d'}`,
                        }}
                      >
                        <span style={{ fontSize: 7 }}>●</span>
                        {user.isActive ? 'faol' : 'bloklangan'}
                      </span>
                    </td>
                    <td className="muted font-mono text-[10px]">
                      {new Date(user.createdAt).toLocaleDateString('uz-UZ')}
                    </td>
                    <td>
                      {me?._id !== user._id && user.role !== 'SUPER_ADMIN' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleToggleActive(user._id)}
                            className="p-1.5 rounded transition-colors"
                            title={user.isActive ? 'Bloklash' : 'Faollashtirish'}
                            style={{ color: user.isActive ? '#f85149' : '#3fb950' }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = user.isActive ? 'rgba(248,81,73,0.1)' : 'rgba(63,185,80,0.1)')}
                            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                          >
                            {user.isActive ? <UserX size={13} /> : <UserCheck size={13} />}
                          </button>

                          {me?.role === 'SUPER_ADMIN' && (
                            <select
                              value={user.role}
                              onChange={(e) => handleRoleChange(user._id, e.target.value)}
                              className="input-field py-1 px-2 font-mono text-[10px]"
                              style={{ width: 'auto', minWidth: 80 }}
                            >
                              <option value="USER">USER</option>
                              <option value="ADMIN">ADMIN</option>
                            </select>
                          )}

                          <button
                            onClick={() => handleDelete(user._id)}
                            className="p-1.5 rounded transition-colors"
                            title="O'chirish"
                            style={{ color: '#6e7681' }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = '#f85149'; e.currentTarget.style.background = 'rgba(248,81,73,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-12">
                      <p className="font-mono text-xs" style={{ color: '#484f58' }}>foydalanuvchilar topilmadi</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminUsers;
