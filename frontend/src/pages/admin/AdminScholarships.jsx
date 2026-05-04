import { useEffect, useState } from 'react';
import { Award, Plus, Trash2, Edit2, Eye, EyeOff, X } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

const empty = { title: '', description: '', requirement: '', icon: 'Award', color: '#3b82f6', order: 0 };

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

const AdminScholarships = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/scholarships');
      setItems(res.data.data || []);
    } catch { toast.error('Yuklab bo\'lmadi'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setShowModal(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({ title: item.title, description: item.description, requirement: item.requirement, icon: item.icon, color: item.color, order: item.order || 0 });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editing) {
        await api.put(`/admin/scholarships/${editing._id}`, form);
        toast.success('Yangilandi');
      } else {
        await api.post('/admin/scholarships', form);
        toast.success('Qo\'shildi');
      }
      setShowModal(false);
      load();
    } catch { toast.error('Xatolik'); }
    finally { setSaving(false); }
  };

  const toggleActive = async (item) => {
    try {
      await api.put(`/admin/scholarships/${item._id}`, { isActive: !item.isActive });
      setItems(prev => prev.map(i => i._id === item._id ? { ...i, isActive: !i.isActive } : i));
    } catch { toast.error('Xatolik'); }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('O\'chirishni tasdiqlaysizmi?')) return;
    try {
      await api.delete(`/admin/scholarships/${id}`);
      toast.success('O\'chirildi');
      setItems(prev => prev.filter(i => i._id !== id));
    } catch { toast.error('Xatolik'); }
  };

  return (
    <div style={{ color: '#e6edf3' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-mono font-bold">Grantlar va Stipendiyalar</h1>
          <p className="font-mono text-xs mt-1" style={{ color: '#6e7681' }}>{items.length} ta grant</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-semibold"
          style={{ background: '#238636', color: '#fff' }}>
          <Plus size={14} /> Grant qo'shish
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 font-mono text-sm" style={{ color: '#6e7681' }}>Yuklanmoqda...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.length === 0 && (
            <div className="col-span-3 text-center py-20">
              <Award size={40} style={{ color: '#484f58', margin: '0 auto 12px' }} />
              <p className="font-mono text-sm" style={{ color: '#6e7681' }}>Hali grant yo'q</p>
            </div>
          )}
          {items.map(item => (
            <div key={item._id} className="rounded-xl p-4" style={{ background: '#161b22', border: '1px solid #21262d', opacity: item.isActive ? 1 : 0.5 }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: item.color + '22', border: `1px solid ${item.color}44` }}>
                  <Award size={18} style={{ color: item.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-sm font-semibold truncate" style={{ color: '#e6edf3' }}>{item.title}</p>
                  <p className="font-mono text-xs truncate" style={{ color: item.color }}>{item.requirement}</p>
                </div>
              </div>
              <p className="font-mono text-xs leading-relaxed mb-3" style={{ color: '#8b949e' }}>{item.description}</p>
              <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid #21262d' }}>
                <button onClick={() => openEdit(item)} className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs"
                  style={{ background: '#21262d', color: '#8b949e' }}>
                  <Edit2 size={10} /> Tahrir
                </button>
                <button onClick={() => toggleActive(item)} className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs"
                  style={{ background: '#21262d', color: item.isActive ? '#d29922' : '#3fb950' }}>
                  {item.isActive ? <><EyeOff size={10} /> Yashir</> : <><Eye size={10} /> Ko'rsat</>}
                </button>
                <button onClick={() => deleteItem(item._id)} className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs ml-auto"
                  style={{ background: 'rgba(248,81,73,0.1)', color: '#f85149' }}>
                  <Trash2 size={10} /> O'chir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="w-full max-w-lg rounded-xl p-6 overflow-y-auto max-h-[90vh]" style={{ background: '#161b22', border: '1px solid #30363d' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-mono font-bold" style={{ color: '#e6edf3' }}>{editing ? 'Tahrirlash' : 'Grant qo\'shish'}</h2>
              <button onClick={() => setShowModal(false)}><X size={16} style={{ color: '#6e7681' }} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              {[
                { key: 'title', label: 'Sarlavha', placeholder: 'SAT 1200+' },
                { key: 'requirement', label: 'Talab', placeholder: 'SAT imtihonidan 1200+ ball' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>{label}</label>
                  <input required value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none"
                    style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                    placeholder={placeholder} />
                </div>
              ))}
              <div>
                <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>Tavsif</label>
                <textarea required value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={3} className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none resize-none"
                  style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                  placeholder="Grant haqida ma'lumot..." />
              </div>
              <div>
                <label className="block font-mono text-xs mb-2" style={{ color: '#8b949e' }}>Rang</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(c => (
                    <button key={c} type="button" onClick={() => setForm(p => ({ ...p, color: c }))}
                      className="w-8 h-8 rounded-lg transition-transform"
                      style={{ background: c, transform: form.color === c ? 'scale(1.2)' : 'none', outline: form.color === c ? `2px solid ${c}` : 'none', outlineOffset: 2 }} />
                  ))}
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-2 rounded-lg font-mono text-sm" style={{ background: '#21262d', color: '#8b949e' }}>
                  Bekor
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 py-2 rounded-lg font-mono text-sm font-semibold disabled:opacity-50"
                  style={{ background: '#238636', color: '#fff' }}>
                  {saving ? 'Saqlanmoqda...' : 'Saqlash'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminScholarships;
