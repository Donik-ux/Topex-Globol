import { useEffect, useState, useRef } from 'react';
import { Image, Plus, Trash2, Eye, EyeOff, Upload, X } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

const CATEGORIES = [
  { value: 'students', label: "O'quvchilar" },
  { value: 'teachers', label: "O'qituvchilar" },
  { value: 'events', label: 'Tadbirlar' },
  { value: 'other', label: 'Boshqa' },
];

const API_URL = import.meta.env.VITE_API_URL || '';

const AdminGallery = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'students', order: 0 });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/gallery');
      setItems(res.data.data || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Yuklab bo\'lmadi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error('Rasm tanlang');
    if (!form.title.trim()) return toast.error('Sarlavha kiriting');
    try {
      setSaving(true);
      const fd = new FormData();
      fd.append('image', file);
      fd.append('title', form.title.trim());
      fd.append('category', form.category);
      fd.append('order', String(form.order));
      await api.post('/admin/gallery', fd);
      toast.success('Rasm qo\'shildi');
      setShowModal(false);
      setFile(null);
      setPreview(null);
      setForm({ title: '', category: 'students', order: 0 });
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Rasm qo\'shishda xatolik');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (item) => {
    try {
      await api.put(`/admin/gallery/${item._id}`, { isActive: !item.isActive });
      setItems(prev => prev.map(i => i._id === item._id ? { ...i, isActive: !i.isActive } : i));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Xatolik');
    }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('O\'chirishni tasdiqlaysizmi?')) return;
    try {
      await api.delete(`/admin/gallery/${id}`);
      toast.success('O\'chirildi');
      setItems(prev => prev.filter(i => i._id !== id));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'O\'chirishda xatolik');
    }
  };

  return (
    <div style={{ color: '#e6edf3' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-mono font-bold" style={{ color: '#e6edf3' }}>Galereya</h1>
          <p className="font-mono text-xs mt-1" style={{ color: '#6e7681' }}>{items.length} ta rasm</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all"
          style={{ background: '#238636', color: '#fff' }}
        >
          <Plus size={14} /> Rasm qo'shish
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 font-mono text-sm" style={{ color: '#6e7681' }}>Yuklanmoqda...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-20">
          <Image size={40} style={{ color: '#484f58', margin: '0 auto 12px' }} />
          <p className="font-mono text-sm" style={{ color: '#6e7681' }}>Hali rasm yo'q</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map(item => (
            <div key={item._id} className="relative group rounded-xl overflow-hidden" style={{ background: '#161b22', border: '1px solid #21262d' }}>
              <div className="aspect-square">
                <img
                  src={`${API_URL}${item.image}`}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  style={{ opacity: item.isActive ? 1 : 0.4 }}
                />
              </div>
              <div className="p-2">
                <p className="font-mono text-[10px] truncate" style={{ color: '#c9d1d9' }}>{item.title}</p>
                <p className="font-mono text-[9px]" style={{ color: '#484f58' }}>
                  {CATEGORIES.find(c => c.value === item.category)?.label}
                </p>
              </div>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => toggleActive(item)}
                  className="w-7 h-7 rounded flex items-center justify-center transition-colors"
                  style={{ background: 'rgba(13,17,23,0.85)' }}
                  title={item.isActive ? 'Yashirish' : 'Ko\'rsatish'}
                >
                  {item.isActive ? <EyeOff size={12} style={{ color: '#d29922' }} /> : <Eye size={12} style={{ color: '#3fb950' }} />}
                </button>
                <button
                  onClick={() => deleteItem(item._id)}
                  className="w-7 h-7 rounded flex items-center justify-center transition-colors"
                  style={{ background: 'rgba(13,17,23,0.85)' }}
                  title="O'chirish"
                >
                  <Trash2 size={12} style={{ color: '#f85149' }} />
                </button>
              </div>
              {!item.isActive && (
                <div className="absolute top-2 left-2">
                  <span className="font-mono text-[9px] px-1.5 py-0.5 rounded" style={{ background: '#6e7681', color: '#0d1117' }}>yashirin</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="w-full max-w-md rounded-xl p-6" style={{ background: '#161b22', border: '1px solid #30363d' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-mono font-bold" style={{ color: '#e6edf3' }}>Rasm qo'shish</h2>
              <button onClick={() => { setShowModal(false); setFile(null); setPreview(null); }}>
                <X size={16} style={{ color: '#6e7681' }} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div
                className="border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors"
                style={{ borderColor: preview ? '#238636' : '#30363d', minHeight: 160, background: '#0d1117' }}
                onClick={() => fileRef.current?.click()}
              >
                {preview ? (
                  <img src={preview} alt="preview" className="max-h-40 rounded-lg object-contain" />
                ) : (
                  <>
                    <Upload size={24} style={{ color: '#484f58', marginBottom: 8 }} />
                    <p className="font-mono text-xs" style={{ color: '#6e7681' }}>Rasm tanlash uchun bosing</p>
                  </>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              </div>

              <div>
                <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>Sarlavha</label>
                <input
                  required value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none"
                  style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                  placeholder="Rasm sarlavhasi"
                />
              </div>

              <div>
                <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>Kategoriya</label>
                <select
                  value={form.category}
                  onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none"
                  style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
                >
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => { setShowModal(false); setFile(null); setPreview(null); }}
                  className="flex-1 py-2 rounded-lg font-mono text-sm transition-colors"
                  style={{ background: '#21262d', color: '#8b949e' }}>
                  Bekor
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 py-2 rounded-lg font-mono text-sm font-semibold transition-colors disabled:opacity-50"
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

export default AdminGallery;
