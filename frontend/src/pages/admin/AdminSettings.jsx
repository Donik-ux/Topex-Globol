import { useEffect, useState } from 'react';
import { Settings, Save, Phone, Mail, MapPin, Clock, Globe, RefreshCw } from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';

const Field = ({ label, value, onChange, placeholder, type = 'text', icon: Icon }) => (
  <div>
    <label className="flex items-center gap-1.5 font-mono text-xs mb-1" style={{ color: '#8b949e' }}>
      {Icon && <Icon size={11} />} {label}
    </label>
    <input
      type={type} value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none transition-colors"
      style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
      onFocus={e => e.target.style.borderColor = '#58a6ff'}
      onBlur={e => e.target.style.borderColor = '#30363d'}
    />
  </div>
);

const TextAreaField = ({ label, value, onChange, placeholder, rows = 3 }) => (
  <div>
    <label className="block font-mono text-xs mb-1" style={{ color: '#8b949e' }}>{label}</label>
    <textarea
      value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} rows={rows}
      className="w-full px-3 py-2 rounded-lg font-mono text-sm outline-none resize-none transition-colors"
      style={{ background: '#0d1117', border: '1px solid #30363d', color: '#e6edf3' }}
      onFocus={e => e.target.style.borderColor = '#58a6ff'}
      onBlur={e => e.target.style.borderColor = '#30363d'}
    />
  </div>
);

const AdminSettings = () => {
  const [form, setForm] = useState({
    phone: '', phone2: '', email: '', address: '', workingHours: '', mapLink: '',
    telegram: '', instagram: '', facebook: '', youtube: '',
    heroTitle: '', heroSubtitle: '', heroBtn: '',
    aboutTitle: '', aboutText: '',
    statsStudents: '', statsBranches: '', statsTeachers: '', statsGrades: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/settings');
      const d = res.data.data;
      setForm({
        phone: d.phone || '', phone2: d.phone2 || '', email: d.email || '',
        address: d.address || '', workingHours: d.workingHours || '', mapLink: d.mapLink || '',
        telegram: d.telegram || '', instagram: d.instagram || '',
        facebook: d.facebook || '', youtube: d.youtube || '',
        heroTitle: d.heroTitle || '', heroSubtitle: d.heroSubtitle || '', heroBtn: d.heroBtn || '',
        aboutTitle: d.aboutTitle || '', aboutText: d.aboutText || '',
        statsStudents: d.statsStudents || '', statsBranches: d.statsBranches || '',
        statsTeachers: d.statsTeachers || '', statsGrades: d.statsGrades || '',
      });
    } catch { toast.error('Yuklab bo\'lmadi'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const set = (key) => (val) => setForm(p => ({ ...p, [key]: val }));

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put('/admin/settings', form);
      toast.success('Sozlamalar saqlandi');
    } catch { toast.error('Xatolik'); }
    finally { setSaving(false); }
  };

  if (loading) return (
    <div className="text-center py-20 font-mono text-sm" style={{ color: '#6e7681' }}>Yuklanmoqda...</div>
  );

  const Section = ({ title, children }) => (
    <div className="rounded-xl p-5 mb-4" style={{ background: '#161b22', border: '1px solid #21262d' }}>
      <h3 className="font-mono text-sm font-semibold mb-4 pb-3" style={{ color: '#58a6ff', borderBottom: '1px solid #21262d' }}>{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
    </div>
  );

  return (
    <div style={{ color: '#e6edf3' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-mono font-bold flex items-center gap-2">
            <Settings size={20} style={{ color: '#58a6ff' }} /> Sayt Sozlamalari
          </h1>
          <p className="font-mono text-xs mt-1" style={{ color: '#6e7681' }}>Saytning umumiy ma'lumotlarini boshqaring</p>
        </div>
        <button onClick={() => load()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-xs transition-colors"
          style={{ background: '#21262d', color: '#8b949e' }}>
          <RefreshCw size={12} /> Yangilash
        </button>
      </div>

      <form onSubmit={handleSave}>
        <Section title="Aloqa Ma'lumotlari">
          <Field label="Telefon 1" value={form.phone} onChange={set('phone')} placeholder="+998 71 123 45 67" icon={Phone} />
          <Field label="Telefon 2" value={form.phone2} onChange={set('phone2')} placeholder="+998 90 123 45 67" icon={Phone} />
          <Field label="Email" value={form.email} onChange={set('email')} placeholder="info@topex.uz" icon={Mail} type="email" />
          <Field label="Ish vaqti" value={form.workingHours} onChange={set('workingHours')} placeholder="Du-Sha: 8:00 - 18:00" icon={Clock} />
          <div className="md:col-span-2">
            <Field label="Manzil" value={form.address} onChange={set('address')} placeholder="Toshkent shahri, Yunusobod tumani..." icon={MapPin} />
          </div>
          <div className="md:col-span-2">
            <Field label="Xarita havolasi (Google Maps embed URL)" value={form.mapLink} onChange={set('mapLink')} placeholder="https://maps.google.com/..." icon={Globe} />
          </div>
        </Section>

        <Section title="Ijtimoiy Tarmoqlar">
          <Field label="Telegram" value={form.telegram} onChange={set('telegram')} placeholder="https://t.me/topextexnikumi" />
          <Field label="Instagram" value={form.instagram} onChange={set('instagram')} placeholder="https://instagram.com/topex..." />
          <Field label="Facebook" value={form.facebook} onChange={set('facebook')} placeholder="https://facebook.com/topex..." />
          <Field label="YouTube" value={form.youtube} onChange={set('youtube')} placeholder="https://youtube.com/@topex..." />
        </Section>

        <Section title="Bosh Sahifa - Hero Qismi">
          <div className="md:col-span-2">
            <Field label="Asosiy sarlavha" value={form.heroTitle} onChange={set('heroTitle')} placeholder="Kelajakni bugun shakllantir" />
          </div>
          <div className="md:col-span-2">
            <TextAreaField label="Kichik matn" value={form.heroSubtitle} onChange={set('heroSubtitle')} placeholder="Topex texnikumida sifatli ta'lim oling..." rows={2} />
          </div>
          <Field label="Tugma matni" value={form.heroBtn} onChange={set('heroBtn')} placeholder="Hozir ariza topshiring" />
        </Section>

        <Section title="Statistika Raqamlari">
          <Field label="O'quvchilar soni" value={form.statsStudents} onChange={set('statsStudents')} placeholder="600+" />
          <Field label="Filiallar soni" value={form.statsBranches} onChange={set('statsBranches')} placeholder="3+" />
          <Field label="Mutaxassislar" value={form.statsTeachers} onChange={set('statsTeachers')} placeholder="50+" />
          <Field label="Sinflar" value={form.statsGrades} onChange={set('statsGrades')} placeholder="10-11" />
        </Section>

        <Section title="'Biz Haqimizda' Bo'limi">
          <div className="md:col-span-2">
            <Field label="Sarlavha" value={form.aboutTitle} onChange={set('aboutTitle')} placeholder="Topex texnikumi haqida" />
          </div>
          <div className="md:col-span-2">
            <TextAreaField label="Matn" value={form.aboutText} onChange={set('aboutText')} placeholder="Texnikum haqida to'liq ma'lumot..." rows={4} />
          </div>
        </Section>

        <div className="flex justify-end">
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm font-semibold transition-all disabled:opacity-50"
            style={{ background: '#238636', color: '#fff' }}>
            <Save size={16} />
            {saving ? 'Saqlanmoqda...' : 'Barcha o\'zgarishlarni saqlash'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
