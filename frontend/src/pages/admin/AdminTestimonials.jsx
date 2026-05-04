import { useEffect, useState, useRef } from 'react';
import { Star, Plus, Trash2, Edit2, Eye, EyeOff, X, Upload } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL || '';
const empty = { name: '', role: "O'quvchi", text: '', rating: 5, order: 0 };

const AdminTestimonials = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/testimonials');
      setItems(res.data.data || []);
    } catch { toast.error('Yuklab bo\'lmadi'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setFile(null); setPreview(null); setShowModal(true); };
  const openEdit = (item) => {
    setEditing(item);
    setForm({ name: item.name, role: item.role, text: item.text, rating: item.rating, order: item.order || 0 });
    setPreview(item.avatar ? `${API_URL}${item.avatar}` : null);
    setFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('avatar', file);
      if (editing) {
        await api.put(`/admin/testimonials/${editing._id}`, fd);
        toast.success('Yangilandi');
      } else {
        await api.post('/admin/testimonials', fd);
        toast.success('Qo\'shildi');
      }
      setShowModal(false);
      load();
    } catch { toast.error('Xatolik'); }
    finally { setSaving(false); }
  };

  const toggleActive = async (item) => {
    try {
      const fd = new FormData();
      fd.append('isActive', !item.isActive);
      await api.put(`/admin/testimonials/${item._id}`, fd);
      setItems(prev => prev.map(i => i._id === item._id ? { ...i, isActive: !i.isActive } : i));
    } catch { toast.error('Xatolik'); }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('O\'chirishni tasdiqlaysizmi?')) return;
    try {
      await api.delete(`/admin/testimonials/${id}`);
      toast.success('O\'chirildi');
      setItems(prev => prev.filter(i => i._id !== id));
    } catch { toast.error('Xatolik'); }
  };

  return (
    <div style={{ color: '#e6edf3' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-mono font-bold">O'quvchi Sharhlari</h1>
          <p className="font-mono text-xs mt-1" style={{ color: '#6e7681' }}>{items.length} ta sharh</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-semibold"
          style={{ background: '#238636', color: '#fff' }}>
          <Plus size={14} /> Sharh qo'shish
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 font-mono text-sm" style={{ color: '#6e7681' }}>Yuklanmoqda...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item._id} className="rounded-xl p-4 relative" style={{ background: '#161b22', border: '1px solid #21262d', opacity: item.isActive ? 1 : 0.6 }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center font-bold text-sm"
                  style={{ background: '#238636', color: '#fff' }}>
                  {item.avatar ? (
                    <img src={`${API_URL}${item.avatar}`} alt={item.name} className="w-full h-full object-cover" />
                  ) : item.name[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-sm font-semibold truncate" style={{ color: '#e6edf3' }}>{item.name}</p>
                  <p className="font-mono text-xs" style={{ color: '#6e7681' }}>{item.role}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={10} fill={s <= item.rating ? '#d29922' : 'none'} style={{ color: '#d29922' }} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="font-mono text-xs leading-relaxed" style={{ color: '#8b949e' }}>"{item.text}"</p>
              <div className="flex gap-2 mt-3 pt-3" style={{ borderTop: '1px solid #21262d' }}>
                <button onClick={() => openEdit(item)} className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs transition-colors"
                  style={{ background: '#21262d', color: '#8b949e' }}>
                  <Edit2 size={10} /> Tahrir
                </button>
                <button onClick={() => toggleActive(item)} className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs transition-colors"
                  style={{ background: '#21262d', color: item.isActive ? '#d29922' : '#3fb950' }}>
                  {item.isActive ? <><EyeOff size={10} /> Yashir</> : <><Eye size={10} /> Ko'rsat</>}
                </button>
                <button onClick={() => deleteItem(item._id)} className="flex items-center gap-1 px-2 py-1 rounded font-mono text-xs ml-auto transition-colors"
                  style={{ background: 'rgba(248,81,73,0.1)', color: '#f85149' }}>
                  <Trash2 size={10} /> O'chir
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="col-span-3 text-center py-20 font-mono text-sm" style={{ color: '#6e7681' }}>Hali sharh yo'q</div>
          )}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="w-full max-w-lg rounded-xl p-6 overflow-y-auto max-h-[90vh]" style={{ background: '#161b22', border: '1px solid #30363d' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-mono font-bold" style={{ color: '#e6edf3' }}>{editing ? 'Tahrirlash' : 'Sharh qo\'shish'}</h2>
              <button onClick={() => setShowModal(false)}><X size={16} style={{ color: '#6e7681' }} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center gap-4 mb-2">
                <div
                  className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center cursor-pointer flex-shrink-0"
                  style={{ background: '#0d1117', border: '2px dashed #30363d' }}
                  onClick={() => fileRef.current?.click()}
                >
                  {preview ? (
                    <img src={preview} alt="preview" className="w-full h-full object-cover" />
                  ) : <Upload size={18} style={{ color: '#484f58' }} />}
                </div>
                <p className="font-mono text-xs" style={{ color: '#6e7681' }}>Rasm yuklash (ixtiyoriy)</p>
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={e => { const f = e.target.files[0]; if (f) { setFile(f); setPreview(URL.createObjectURL(f)); } }} />
              </div>
              {[
                { key: 'name', label: 'Ism', placeholder: 'Ism Familiya' },
                { key: 'role', label: 'Lavozim/Sinf', placeholder: "O'quvchi, 11-sinf" },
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
                <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>Sharh matni</label>
                <textarea required value={form.text} onChange={e => setForm(p => ({ ...p, text: e.target.value }))}
                  rows={3} className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none resize-none"
                  style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                  placeholder="O'quvchi sharhi..." />
              </div>
              <div>
                <label className="block font-mono text-xs mb-2" style={{ color: '#8b949e' }}>Reyting: {form.rating}/5</label>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(s => (
                    <button key={s} type="button" onClick={() => setForm(p => ({ ...p, rating: s }))}
                      className="w-8 h-8 rounded flex items-center justify-center transition-colors"
                      style={{ background: s <= form.rating ? '#d29922' : '#21262d' }}>
                      <Star size={14} fill={s <= form.rating ? '#fff' : 'none'} style={{ color: s <= form.rating ? '#fff' : '#6e7681' }} />
                    </button>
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

export default AdminTestimonials;
