import { useEffect, useState } from 'react';
import { HelpCircle, Plus, Trash2, Edit2, Eye, EyeOff, X, ChevronDown } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

const empty = { question: '', answer: '', order: 0 };

const AdminFAQ = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/faq');
      setItems(res.data.data || []);
    } catch { toast.error('Yuklab bo\'lmadi'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setShowModal(true); };
  const openEdit = (item) => { setEditing(item); setForm({ question: item.question, answer: item.answer, order: item.order || 0 }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editing) {
        await api.put(`/admin/faq/${editing._id}`, form);
        toast.success('Yangilandi');
      } else {
        await api.post('/admin/faq', form);
        toast.success('Qo\'shildi');
      }
      setShowModal(false);
      load();
    } catch { toast.error('Xatolik'); }
    finally { setSaving(false); }
  };

  const toggleActive = async (item) => {
    try {
      await api.put(`/admin/faq/${item._id}`, { isActive: !item.isActive });
      setItems(prev => prev.map(i => i._id === item._id ? { ...i, isActive: !i.isActive } : i));
    } catch { toast.error('Xatolik'); }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('O\'chirishni tasdiqlaysizmi?')) return;
    try {
      await api.delete(`/admin/faq/${id}`);
      toast.success('O\'chirildi');
      setItems(prev => prev.filter(i => i._id !== id));
    } catch { toast.error('Xatolik'); }
  };

  return (
    <div style={{ color: '#e6edf3' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-mono font-bold">Ko'p So'raladigan Savollar</h1>
          <p className="font-mono text-xs mt-1" style={{ color: '#6e7681' }}>{items.length} ta savol</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-semibold"
          style={{ background: '#238636', color: '#fff' }}>
          <Plus size={14} /> Savol qo'shish
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 font-mono text-sm" style={{ color: '#6e7681' }}>Yuklanmoqda...</div>
      ) : (
        <div className="space-y-2">
          {items.length === 0 && (
            <div className="text-center py-20">
              <HelpCircle size={40} style={{ color: '#484f58', margin: '0 auto 12px' }} />
              <p className="font-mono text-sm" style={{ color: '#6e7681' }}>Hali savol yo'q</p>
            </div>
          )}
          {items.map((item, idx) => (
            <div key={item._id} className="rounded-xl overflow-hidden" style={{ background: '#161b22', border: '1px solid #21262d', opacity: item.isActive ? 1 : 0.5 }}>
              <div
                className="flex items-center gap-3 px-4 py-3 cursor-pointer"
                onClick={() => setExpanded(expanded === item._id ? null : item._id)}
              >
                <span className="font-mono text-xs flex-shrink-0" style={{ color: '#484f58' }}>#{idx + 1}</span>
                <p className="flex-1 font-mono text-sm font-medium" style={{ color: '#e6edf3' }}>{item.question}</p>
                <div className="flex items-center gap-2">
                  <button onClick={e => { e.stopPropagation(); openEdit(item); }}
                    className="p-1.5 rounded transition-colors" style={{ color: '#6e7681' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#58a6ff'}
                    onMouseLeave={e => e.currentTarget.style.color = '#6e7681'}>
                    <Edit2 size={13} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); toggleActive(item); }}
                    className="p-1.5 rounded transition-colors"
                    style={{ color: item.isActive ? '#d29922' : '#3fb950' }}>
                    {item.isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                  <button onClick={e => { e.stopPropagation(); deleteItem(item._id); }}
                    className="p-1.5 rounded transition-colors" style={{ color: '#f85149' }}>
                    <Trash2 size={13} />
                  </button>
                  <ChevronDown size={14} style={{ color: '#6e7681', transform: expanded === item._id ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </div>
              </div>
              {expanded === item._id && (
                <div className="px-4 pb-4 pt-1" style={{ borderTop: '1px solid #21262d' }}>
                  <p className="font-mono text-sm leading-relaxed" style={{ color: '#8b949e' }}>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="w-full max-w-lg rounded-xl p-6" style={{ background: '#161b22', border: '1px solid #30363d' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-mono font-bold" style={{ color: '#e6edf3' }}>{editing ? 'Tahrirlash' : 'Savol qo\'shish'}</h2>
              <button onClick={() => setShowModal(false)}><X size={16} style={{ color: '#6e7681' }} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>Savol</label>
                <input required value={form.question} onChange={e => setForm(p => ({ ...p, question: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none"
                  style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                  placeholder="Savol matni..." />
              </div>
              <div>
                <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>Javob</label>
                <textarea required value={form.answer} onChange={e => setForm(p => ({ ...p, answer: e.target.value }))}
                  rows={5} className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none resize-none"
                  style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                  placeholder="Batafsil javob..." />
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

export default AdminFAQ;
