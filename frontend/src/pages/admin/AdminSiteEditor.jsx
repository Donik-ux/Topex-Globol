import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Home, BarChart3, Info, BookOpen, List, CheckSquare,
  Video, HelpCircle, MessageSquare, GraduationCap, FileText,
  Image, Award, Phone,
  Save, Plus, Trash2, Upload,
  ExternalLink, Loader2, Edit2, X, Eye, Camera,
} from 'lucide-react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';
import ConfirmModal from '../../components/ui/ConfirmModal';

const API_URL = import.meta.env.VITE_API_URL || '';

const imgSrc = (url) => {
  if (!url) return '';
  if (url.startsWith('http') || url.startsWith('/assets')) return url;
  return `${API_URL}${url}`;
};

const ICON_OPTIONS = ['Code','TrendingUp','Palette','ShieldCheck','Hotel','BarChart3','FlaskConical','Sprout','BookOpen','Star','Award','Users','Globe','Cpu','Music','Camera'];

/* ─── Small reusable components ─────────────────────────── */

const Field = ({ label, value, onChange, type = 'text', placeholder }) => (
  <div>
    <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
    <input
      type={type} value={value ?? ''} onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 rounded-lg text-sm outline-none border border-gray-200 focus:border-blue-500 transition-colors"
    />
  </div>
);

const TextArea = ({ label, value, onChange, rows = 4, placeholder }) => (
  <div>
    <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
    <textarea
      value={value ?? ''} onChange={e => onChange(e.target.value)}
      rows={rows} placeholder={placeholder}
      className="w-full px-3 py-2 rounded-lg text-sm outline-none border border-gray-200 focus:border-blue-500 transition-colors resize-none"
    />
  </div>
);

const ImageUpload = ({ value, onChange, label = 'Rasm' }) => {
  const ref = useRef();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      setUploading(true);
      const res = await api.post('/admin/settings/upload-image', fd);
      onChange(res.data.data.url);
      toast.success('Rasm yuklandi');
    } catch {
      toast.error('Yuklashda xatolik');
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = '';
    }
  };

  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-2">{label}</label>
      <div className="flex items-center gap-3 flex-wrap">
        {value && (
          <img src={imgSrc(value)} alt="" className="w-20 h-20 object-cover rounded-xl border border-gray-200" />
        )}
        <button type="button" onClick={() => ref.current?.click()} disabled={uploading}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm border-2 border-dashed border-gray-300 hover:border-blue-400 text-blue-600 transition-colors disabled:opacity-60">
          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          {uploading ? 'Yuklanmoqda...' : 'Rasm yuklash'}
        </button>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>
    </div>
  );
};

const SaveBtn = ({ onClick, saving, saved }) => (
  <button onClick={onClick} disabled={saving}
    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-60 hover:-translate-y-0.5"
    style={{ background: saved ? '#16A34A' : '#272829', color: '#fff', transition: 'background 0.3s' }}>
    {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
    {saving ? 'Saqlanmoqda...' : saved ? 'Saqlandi ✓' : 'Saqlash'}
  </button>
);

/* ─── Section Editors ───────────────────────────────────── */

const HeroEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="md:col-span-2">
        <TextArea label="Asosiy sarlavha (h1)" value={s.heroTitle} onChange={v => onChange('heroTitle', v)} rows={3}
          placeholder="Kelajak kasbini bugun egallang..." />
      </div>
      <div className="md:col-span-2">
        <TextArea label="Kichik matn (paragraf)" value={s.heroSubtitle} onChange={v => onChange('heroSubtitle', v)} rows={2}
          placeholder="Topex Texnikumida zamonaviy yo'nalishlar..." />
      </div>
      <Field label="Tugma matni" value={s.heroBtn} onChange={v => onChange('heroBtn', v)} placeholder="Yo'nalishlarni ko'rish" />
    </div>
    <ImageUpload label="O'ng tomonidagi rasm (asosiy)" value={s.heroImage} onChange={v => onChange('heroImage', v)} />
    <div className="p-4 rounded-xl border border-blue-100 bg-blue-50">
      <p className="text-xs font-semibold text-blue-700 mb-3">Fon rasmi (orqa taraf, shaffof)</p>
      <ImageUpload label="Fon rasmi" value={s.heroBgImage} onChange={v => onChange('heroBgImage', v)} />
    </div>
    <div className="flex justify-end pt-2">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

const StatsEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <Field label="O'quvchilar soni" value={s.statsStudents} onChange={v => onChange('statsStudents', v)} placeholder="600+" />
      <Field label="Filiallar soni"   value={s.statsBranches} onChange={v => onChange('statsBranches', v)} placeholder="3+" />
      <Field label="Mutaxassislar"    value={s.statsTeachers} onChange={v => onChange('statsTeachers', v)} placeholder="50+" />
      <Field label="Sinflar"          value={s.statsGrades}   onChange={v => onChange('statsGrades', v)}   placeholder="10–11" />
    </div>
    <div className="flex justify-end">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

const AboutEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-4">
    <Field label="Sarlavha" value={s.aboutTitle} onChange={v => onChange('aboutTitle', v)} placeholder="Toshkentning zamonaviy texnikumi" />
    <TextArea label="Matn" value={s.aboutText} onChange={v => onChange('aboutText', v)} rows={5} placeholder="Texnikum haqida ma'lumot..." />
    <ImageUpload label="Rasm" value={s.aboutImage} onChange={v => onChange('aboutImage', v)} />
    <div className="flex justify-end">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

const SubjectsEditor = ({ subjects, onChange, onSave, saving, saved }) => {
  const [editing, setEditing] = useState(null);
  const [pendingRemove, setPendingRemove] = useState(null);

  const update = (idx, key, val) => {
    const arr = [...subjects];
    arr[idx] = { ...arr[idx], [key]: val };
    onChange(arr);
  };

  const addNew = () => {
    const newItem = { id: Date.now(), name: 'Yangi yo\'nalish', desc: 'Tavsif...', duration: '2 yil', features: 'Feature 1, Feature 2', imgUrl: '', iconName: 'BookOpen' };
    onChange([...subjects, newItem]);
    setEditing(subjects.length);
  };

  const remove = (idx) => { setPendingRemove(idx); };
  const confirmRemove = () => {
    const arr = subjects.filter((_, i) => i !== pendingRemove);
    onChange(arr);
    if (editing === pendingRemove) setEditing(null);
    setPendingRemove(null);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">Jami: <strong>{subjects.length}</strong> ta yo'nalish</p>
        <button onClick={addNew}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
          <Plus size={14} /> Yangi qo'shish
        </button>
      </div>

      {subjects.map((sub, idx) => (
        <div key={sub.id || idx} className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50">
            <div className="flex items-center gap-3">
              {sub.imgUrl && <img src={imgSrc(sub.imgUrl)} alt="" className="w-10 h-10 object-cover rounded-lg" />}
              <div>
                <p className="font-semibold text-sm text-gray-800">{sub.name}</p>
                <p className="text-xs text-gray-400">{sub.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setEditing(editing === idx ? null : idx)}
                className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors">
                <Edit2 size={14} />
              </button>
              <button onClick={() => remove(idx)}
                className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {editing === idx && (
            <div className="p-4 space-y-3 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Field label="Nomi" value={sub.name} onChange={v => update(idx, 'name', v)} />
                <Field label="Davomiyligi" value={sub.duration} onChange={v => update(idx, 'duration', v)} placeholder="2 yil" />
                <div className="md:col-span-2">
                  <TextArea label="Tavsif" value={sub.desc} onChange={v => update(idx, 'desc', v)} rows={2} />
                </div>
                <div className="md:col-span-2">
                  <Field label="Imkoniyatlar (vergul bilan ajrating)" value={sub.features} onChange={v => update(idx, 'features', v)}
                    placeholder="Frontend & Backend, Mobil ilovalar, Portfolio" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Ikonka</label>
                  <select value={sub.iconName || 'BookOpen'} onChange={e => update(idx, 'iconName', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm border border-gray-200 outline-none">
                    {ICON_OPTIONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                  </select>
                </div>
              </div>
              <ImageUpload label="Rasm" value={sub.imgUrl} onChange={v => update(idx, 'imgUrl', v)} />
            </div>
          )}
        </div>
      ))}

      <div className="flex justify-end pt-2">
        <SaveBtn onClick={onSave} saving={saving} saved={saved} />
      </div>

      <ConfirmModal
        isOpen={pendingRemove !== null}
        onClose={() => setPendingRemove(null)}
        onConfirm={confirmRemove}
        title="Yo'nalishni o'chirish"
        message="Bu yo'nalish ro'yxatdan butunlay o'chiriladi. Saqlashni unutmang."
        confirmLabel="Ha, o'chirish"
      />
    </div>
  );
};

const ExtrasEditor = ({ extras, onChange, onSave, saving, saved }) => {
  const addItem = () => onChange([...extras, 'Yangi faoliyat']);
  const removeItem = (i) => onChange(extras.filter((_, idx) => idx !== i));
  const updateItem = (i, val) => { const a = [...extras]; a[i] = val; onChange(a); };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">Sinfdan tashqari faoliyatlar</p>
        <button onClick={addItem}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
          <Plus size={14} /> Qo'shish
        </button>
      </div>
      {extras.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <input value={item} onChange={e => updateItem(i, e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg text-sm border border-gray-200 outline-none focus:border-blue-500 transition-colors" />
          <button onClick={() => removeItem(i)} className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <div className="flex justify-end pt-2">
        <SaveBtn onClick={onSave} saving={saving} saved={saved} />
      </div>
    </div>
  );
};

const FeaturesEditor = ({ features, onChange, onSave, saving, saved }) => {
  const updateItem = (i, key, val) => {
    const arr = [...features];
    arr[i] = { ...arr[i], [key]: val };
    onChange(arr);
  };
  const addItem = () => onChange([...features, { title: 'Yangi afzallik', desc: 'Tavsif...' }]);
  const removeItem = (i) => onChange(features.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <button onClick={addItem}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors">
          <Plus size={14} /> Qo'shish
        </button>
      </div>
      {features.map((feat, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-700">{feat.title}</p>
            <button onClick={() => removeItem(i)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
              <Trash2 size={13} />
            </button>
          </div>
          <Field label="Sarlavha" value={feat.title} onChange={v => updateItem(i, 'title', v)} />
          <TextArea label="Tavsif" value={feat.desc} onChange={v => updateItem(i, 'desc', v)} rows={2} />
        </div>
      ))}
      <div className="flex justify-end pt-2">
        <SaveBtn onClick={onSave} saving={saving} saved={saved} />
      </div>
    </div>
  );
};

/* ─── Grant Kartalari Editor ─────────────────────────────── */

const ScholarshipCardsEditor = ({ cards, onChange, onSave, saving, saved }) => {
  const COLOR_OPTIONS = ['blue', 'teal', 'blue2', 'coral'];
  const update = (i, key, val) => {
    const arr = [...cards];
    arr[i] = { ...arr[i], [key]: val };
    onChange(arr);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-gray-500">4 ta grant kartasini tahrirlang (rang, miqdor, matn)</p>
      {cards.map((card, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-3">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Grant Kartasi {i + 1}</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Sarlavha" value={card.title} onChange={v => update(i, 'title', v)} placeholder="SAT 1200+" />
            <Field label="Kichik matn" value={card.subtitle} onChange={v => update(i, 'subtitle', v)} placeholder="IELTS 7.0+" />
            <Field label="Miqdor" value={card.amount} onChange={v => update(i, 'amount', v)} placeholder="2 MLN" />
            <Field label="Valyuta" value={card.amountUnit} onChange={v => update(i, 'amountUnit', v)} placeholder="so'm" />
            <Field label="Badge matni" value={card.badge} onChange={v => update(i, 'badge', v)} placeholder="Deyarli bepul o'qish" />
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1">Rang turi</label>
              <select value={card.colorType || 'blue'} onChange={e => update(i, 'colorType', e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm border border-gray-200 outline-none">
                {COLOR_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
      ))}
      <div className="flex justify-end pt-2">
        <SaveBtn onClick={onSave} saving={saving} saved={saved} />
      </div>
    </div>
  );
};

/* ─── Courses Page Editor ────────────────────────────────── */

const CoursesHighlightsEditor = ({ highlights, onChange }) => {
  const update = (i, key, val) => {
    const arr = [...highlights];
    arr[i] = { ...arr[i], [key]: val };
    onChange(arr);
  };
  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-500 font-semibold">Hero bo'limidagi 4 ta kichik karta:</p>
      {highlights.map((item, i) => (
        <div key={i} className="border border-gray-200 rounded-xl p-4 space-y-3">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Karta {i + 1}</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Sarlavha" value={item.title} onChange={v => update(i, 'title', v)} />
            <Field label="O'quvchilar soni" value={item.students} onChange={v => update(i, 'students', v)} placeholder="120+" />
          </div>
          <ImageUpload label="Kichik rasm" value={item.img} onChange={v => update(i, 'img', v)} />
        </div>
      ))}
    </div>
  );
};

const CoursesPageEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-6">
    <div>
      <h3 className="text-sm font-bold text-gray-700 mb-3 pb-2 border-b border-gray-100">Hero Bo'limi</h3>
      <div className="space-y-4">
        <Field label="Sarlavha (h1)" value={s.coursesHeroTitle} onChange={v => onChange('coursesHeroTitle', v)} placeholder="Barcha kurslar va yo'nalishlar" />
        <TextArea label="Kichik matn" value={s.coursesHeroSubtitle} onChange={v => onChange('coursesHeroSubtitle', v)} rows={2} />
        <ImageUpload label="O'ng tomonidagi rasm" value={s.coursesHeroImage} onChange={v => onChange('coursesHeroImage', v)} />
      </div>
    </div>
    <div>
      <h3 className="text-sm font-bold text-gray-700 mb-3 pb-2 border-b border-gray-100">Kichik Kartalar (4 ta)</h3>
      <CoursesHighlightsEditor
        highlights={s.coursesHighlights || []}
        onChange={v => onChange('coursesHighlights', v)}
      />
    </div>
    <div>
      <h3 className="text-sm font-bold text-gray-700 mb-3 pb-2 border-b border-gray-100">CTA Bo'limi (Pastki qism)</h3>
      <div className="space-y-3">
        <Field label="Sarlavha" value={s.coursesCtaTitle} onChange={v => onChange('coursesCtaTitle', v)} placeholder="Farzandingizni Topexga yozing!" />
        <Field label="Kichik matn" value={s.coursesCtaSubtitle} onChange={v => onChange('coursesCtaSubtitle', v)} placeholder="Ariza qoldiring — biz siz bilan bog'lanamiz" />
        <Field label="Telefon raqam" value={s.coursesCtaPhone} onChange={v => onChange('coursesCtaPhone', v)} placeholder="+998909898447" />
      </div>
    </div>
    <div className="flex justify-end">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

/* ─── Gallery / Blog Hero Editors ───────────────────────── */

const GalleryHeroEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-4">
    <Field label="Sarlavha (h1)" value={s.galleryHeroTitle} onChange={v => onChange('galleryHeroTitle', v)} placeholder="Topex hayoti kadrlarda" />
    <TextArea label="Kichik matn" value={s.galleryHeroSubtitle} onChange={v => onChange('galleryHeroSubtitle', v)} rows={2} />
    <ImageUpload label="Fon rasmi (Hero)" value={s.galleryHeroImage} onChange={v => onChange('galleryHeroImage', v)} />
    <div className="flex justify-end">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

const BlogHeroEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-4">
    <Field label="Sarlavha (h1)" value={s.blogHeroTitle} onChange={v => onChange('blogHeroTitle', v)} placeholder="Bizning Videolar" />
    <TextArea label="Kichik matn" value={s.blogHeroSubtitle} onChange={v => onChange('blogHeroSubtitle', v)} rows={2} />
    <ImageUpload label="Fon rasmi (Hero)" value={s.blogHeroImage} onChange={v => onChange('blogHeroImage', v)} />
    <div className="flex justify-end">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

/* ─── Contact Editor ─────────────────────────────────────── */

const ContactEditor = ({ s, onChange, onSave, saving, saved }) => (
  <div className="space-y-6">
    <div>
      <h3 className="text-sm font-bold text-gray-700 mb-3 pb-2 border-b border-gray-100">Telefon va Aloqa</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Asosiy telefon" value={s.phone} onChange={v => onChange('phone', v)} placeholder="+998 71 123 45 67" />
        <Field label="Qo'shimcha telefon" value={s.phone2} onChange={v => onChange('phone2', v)} placeholder="+998 90 123 45 67" />
        <Field label="Email" value={s.email} onChange={v => onChange('email', v)} placeholder="info@topex.uz" />
        <Field label="Ish vaqti" value={s.workingHours} onChange={v => onChange('workingHours', v)} placeholder="Du-Sha: 8:00-18:00" />
        <div className="md:col-span-2">
          <Field label="Manzil" value={s.address} onChange={v => onChange('address', v)} placeholder="Toshkent shahri, Chilonzor tumani" />
        </div>
        <div className="md:col-span-2">
          <Field label="Xarita havolasi (Google Maps embed URL)" value={s.mapLink} onChange={v => onChange('mapLink', v)} placeholder="https://maps.google.com/..." />
        </div>
      </div>
    </div>
    <div>
      <h3 className="text-sm font-bold text-gray-700 mb-3 pb-2 border-b border-gray-100">Ijtimoiy Tarmoqlar</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Telegram" value={s.telegram} onChange={v => onChange('telegram', v)} placeholder="https://t.me/topex_uz" />
        <Field label="Instagram" value={s.instagram} onChange={v => onChange('instagram', v)} placeholder="https://instagram.com/topex.uz" />
        <Field label="Facebook" value={s.facebook} onChange={v => onChange('facebook', v)} placeholder="https://facebook.com/topex.uz" />
        <Field label="YouTube" value={s.youtube} onChange={v => onChange('youtube', v)} placeholder="https://youtube.com/@topex" />
      </div>
    </div>
    <div>
      <h3 className="text-sm font-bold text-gray-700 mb-3 pb-2 border-b border-gray-100">Footer Tavsifi</h3>
      <TextArea
        label="Footer qismidagi texnikum tavsifi"
        value={s.footerDescription}
        onChange={v => onChange('footerDescription', v)}
        rows={3}
        placeholder="Toshkent, Chilonzor tumanidagi zamonaviy xususiy texnikum..."
      />
    </div>
    <div className="flex justify-end pt-2">
      <SaveBtn onClick={onSave} saving={saving} saved={saved} />
    </div>
  </div>
);

/* ─── Linked section shortcut ────────────────────────────── */

const LinkedSection = ({ label, to, desc }) => (
  <div className="flex items-center justify-between p-5 rounded-xl border border-gray-200 bg-gray-50">
    <div>
      <p className="font-semibold text-gray-800">{label}</p>
      <p className="text-sm text-gray-400 mt-0.5">{desc}</p>
    </div>
    <Link to={to}
      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-gray-800 text-white hover:bg-blue-600 transition-colors">
      Boshqarish <ExternalLink size={13} />
    </Link>
  </div>
);

/* ─── Main Page ──────────────────────────────────────────── */

const SECTIONS = [
  { id: 'hero',         label: "Hero Bo'limi",            icon: Home },
  { id: 'stats',        label: 'Statistika Raqamlari',    icon: BarChart3 },
  { id: 'about',        label: "Biz Haqimizda",           icon: Info },
  { id: 'subjects',     label: "Yo'nalishlar",             icon: BookOpen },
  { id: 'extras',       label: "Qo'shimcha Imkoniyatlar",  icon: List },
  { id: 'features',     label: "Nega Bizni Tanlash",      icon: CheckSquare },
  { id: 'grants',       label: "Grant Kartalari",          icon: Award },
  { id: 'courses_page', label: "Kurslar Sahifasi",         icon: GraduationCap },
  { id: 'gallery_page', label: "Galereya Sahifasi",        icon: Camera },
  { id: 'blog_page',    label: "Blog Sahifasi",            icon: FileText },
  { id: 'contact',      label: "Kontakt va Ijtimoiy",      icon: Phone },
  { id: 'other',        label: "Boshqa Bo'limlar",         icon: Eye },
];

const AdminSiteEditor = () => {
  const [settings, setSettings] = useState(null);
  const [active, setActive] = useState('hero');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/settings');
      const d = res.data.data;
      // Ensure array fields exist with defaults
      if (!d.subjects || d.subjects.length === 0) {
        d.subjects = [
          { id: 1, name: 'Dasturlash', desc: "Kod yozishdan tortib, murakkab tizimlar yaratishgacha.", duration: '2 yil', features: "Frontend & Backend, Mobil ilovalar, Portfolio yaratish", imgUrl: '/assets/images/DSC00827.jpg', iconName: 'Code' },
          { id: 2, name: 'Marketing va Agrobiznes', desc: "Zamonaviy savdo san'ati va agrar soha menejmenti.", duration: '2 yil', features: "SMM & Brending, Bozor tahlili, Eksport-import", imgUrl: '/assets/images/DSC00912.jpg', iconName: 'TrendingUp' },
          { id: 3, name: 'Kompyuter Grafikasi', desc: '3D modellashtirish, brending va vizual kontent.', duration: '2 yil', features: "Adobe Photoshop/Illustrator, 3D Blender, Motion dizayn", imgUrl: '/assets/images/DSC01093.jpg', iconName: 'Palette' },
          { id: 4, name: 'Bank Nazoratchisi', desc: 'Moliya tizimi xavfsizligi va audit mutaxassisi.', duration: '2 yil', features: "Kredit tahlili, Xavfsizlik tizimlari, Bank auditi", imgUrl: '/assets/famali-photo/DSC00875.jpg', iconName: 'ShieldCheck' },
          { id: 5, name: 'Mehmonxona Boshqaruvi', desc: "Xalqaro servis va mehmondo'stlik san'ati.", duration: '2 yil', features: "Service Management, Event planning, Xorijiy tillar", imgUrl: '/assets/famali-photo/DSC00954.jpg', iconName: 'Hotel' },
          { id: 6, name: 'Raqamli Axborotlar Analitigi', desc: "Ma'lumotlar tahlili va biznes-bashorat.", duration: '2 yil', features: "Big Data, Excel & SQL, Biznes strategiya", imgUrl: '/assets/famali-photo/DSC00955.jpg', iconName: 'BarChart3' },
          { id: 7, name: 'Laborant-Analitik', desc: 'Tibbiy va sanoat tahlillari ustasi.', duration: '2 yil', features: "Kimyoviy tahlil, Sanoat laboratoriyasi, Sifat nazorati", imgUrl: '/assets/famali-photo/DSC00964.jpg', iconName: 'FlaskConical' },
          { id: 8, name: "Dorivor O'simliklar Laboranti", desc: 'Farmatsevtika va fitoterapiya sirlari.', duration: '2 yil', features: "Botanika, Dori tayyorlash, Fitoterapiya", imgUrl: '/assets/famali-photo/DSC00980.jpg', iconName: 'Sprout' },
        ];
      }
      if (!d.extras || d.extras.length === 0) {
        d.extras = ["IT va Robototexnika", "Ingliz tili (IELTS tayyorlov)", "Matematika olimpiadasi", "Shaxmat", "Stol tennisi", "Ijodiy to'garaklar"];
      }
      if (!d.features || d.features.length === 0) {
        d.features = [
          { title: "Tajribali o'qituvchilar", desc: "Har bir fandan yuqori malakali va tajribali pedagoglar jamoasi" },
          { title: "Zamonaviy sinf xonalar",  desc: "Eng zamonaviy jihozlar, laboratoriya va multimedia vositalari" },
          { title: "Individual yondashuv",    desc: "Har bir o'quvchiga alohida e'tibor va o'quv rejasi" },
          { title: "Olimpiada natijalari",    desc: "Respublika va xalqaro olimpiadalarda yuksak yutuqlar" },
        ];
      }
      if (!d.coursesHighlights || d.coursesHighlights.length === 0) {
        d.coursesHighlights = [
          { img: '/assets/icons/icon-02.jpg', title: 'Kimyo',       students: '120+' },
          { img: '/assets/icons/icon-04.jpg', title: 'Adabiyot',    students: '85+' },
          { img: '/assets/icons/icon-06.jpg', title: 'Olimpiadalar', students: '200+' },
          { img: '/assets/icons/icon-08.jpg', title: 'Tadqiqot',    students: '60+' },
        ];
      }
      if (!d.scholarshipCards || d.scholarshipCards.length === 0) {
        d.scholarshipCards = [
          { title: 'SAT 1200+',       subtitle: '',              amount: '2 MLN',    amountUnit: "so'm", badge: "Deyarli bepul o'qish", colorType: 'blue' },
          { title: 'Chet tili C1',    subtitle: 'IELTS 7.0+',   amount: '1 MLN',    amountUnit: "so'm", badge: 'Katta chegirma',       colorType: 'teal' },
          { title: 'Chet tili B2',    subtitle: 'IELTS 5.5-6.5',amount: '500 MING', amountUnit: "so'm", badge: 'Stipendiya',           colorType: 'blue2' },
          { title: 'Fan sertifikati', subtitle: 'B+ darajasi',  amount: '500 MING', amountUnit: "so'm", badge: 'Stipendiya',           colorType: 'coral' },
        ];
      }
      if (!d.blogHeroImage)    d.blogHeroImage    = '/assets/images/DSC01036.jpg';
      if (!d.galleryHeroImage) d.galleryHeroImage = '/assets/images/DSC01036.jpg';
      if (!d.coursesHeroImage) d.coursesHeroImage = '/assets/images/DSC01036.jpg';
      if (!d.heroBgImage)      d.heroBgImage      = '/assets/images/DSC01093.jpg';
      if (!d.footerDescription) d.footerDescription = "Toshkent, Chilonzor tumanidagi zamonaviy xususiy texnikum. 10-11 sinflar. Sifatli ta'lim, tajribali o'qituvchilar.";
      setSettings(d);
    } catch {
      toast.error('Yuklab bo\'lmadi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const change = (key, val) => setSettings(p => ({ ...p, [key]: val }));

  const save = async (fields) => {
    if (!settings) return;
    const payload = {};
    fields.forEach(f => { payload[f] = settings[f]; });
    try {
      setSaving(true);
      await api.put('/admin/settings', payload);
      toast.success('Saqlandi ✓');
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      toast.error('Xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const getBadgeCount = (id) => {
    if (!settings) return 0;
    if (id === 'subjects') return settings.subjects?.length || 0;
    if (id === 'extras') return settings.extras?.length || 0;
    if (id === 'features') return settings.features?.length || 0;
    if (id === 'grants') return settings.scholarshipCards?.length || 0;
    return 0;
  };

  if (loading) return (
    <div className="flex items-center justify-center py-32">
      <Loader2 size={32} className="animate-spin text-blue-600" />
    </div>
  );

  if (!settings) return null;

  return (
    <>
      <Helmet><title>Sayt Muhariri – TOPEX Admin</title></Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sayt Muhariri</h1>
          <p className="text-sm text-gray-500 mt-1">Saytdagi barcha ma'lumotlarni shu yerdan o'zgartiring</p>
        </div>

        <div className="flex gap-5">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0 space-y-1 sticky top-20 self-start max-h-[calc(100vh-6rem)] overflow-y-auto">
            {SECTIONS.map(({ id, label, icon: Icon }) => {
              const badgeCount = getBadgeCount(id);
              return (
                <button key={id} onClick={() => setActive(id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left"
                  style={active === id
                    ? { background: '#272829', color: '#fff' }
                    : { background: 'transparent', color: '#61677A' }}
                  onMouseEnter={e => { if (active !== id) { e.currentTarget.style.background = '#F1F2F4'; e.currentTarget.style.color = '#272829'; } }}
                  onMouseLeave={e => { if (active !== id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#61677A'; } }}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                  {badgeCount > 0 && (
                    <span style={{
                      background: active === id ? 'rgba(255,255,255,0.2)' : '#E5E7EA',
                      color: active === id ? '#fff' : '#61677A',
                      borderRadius: 8,
                      fontSize: 9,
                      padding: '1px 5px',
                      marginLeft: 'auto',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}>
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
            <div className="pt-3 mt-3 border-t border-gray-200">
              <p className="px-3 text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Tezkor havolalar</p>
              {[
                { label: 'Videolar',    to: '/admin/home-videos',  icon: Video },
                { label: 'FAQ',         to: '/admin/faq',          icon: HelpCircle },
                { label: 'Sharhlar',    to: '/admin/testimonials', icon: MessageSquare },
                { label: 'Kurslar',     to: '/admin/courses',      icon: GraduationCap },
                { label: 'Blog',        to: '/admin/blog',         icon: FileText },
                { label: 'Galereya',    to: '/admin/gallery',      icon: Image },
                { label: 'Grantlar',    to: '/admin/scholarships', icon: Award },
              ].map(({ label, to, icon: Icon }) => (
                <Link key={to} to={to}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                  <Icon size={14} />
                  <span>{label}</span>
                  <ExternalLink size={10} className="ml-auto" />
                </Link>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0 rounded-xl border border-gray-200 bg-white p-6">
            {active === 'hero' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Hero Bo'limi (Bosh sahifa)</h2>
                <HeroEditor s={settings} onChange={change} onSave={() => save(['heroTitle','heroSubtitle','heroBtn','heroImage','heroBgImage'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'stats' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Statistika Raqamlari</h2>
                <StatsEditor s={settings} onChange={change} onSave={() => save(['statsStudents','statsBranches','statsTeachers','statsGrades'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'about' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Biz Haqimizda Bo'limi</h2>
                <AboutEditor s={settings} onChange={change} onSave={() => save(['aboutTitle','aboutText','aboutImage'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'subjects' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Yo'nalishlar (Fanlar)</h2>
                <SubjectsEditor subjects={settings.subjects || []} onChange={v => change('subjects', v)} onSave={() => save(['subjects'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'extras' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Qo'shimcha Imkoniyatlar</h2>
                <ExtrasEditor extras={settings.extras || []} onChange={v => change('extras', v)} onSave={() => save(['extras'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'features' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Nega Bizni Tanlash (Afzalliklar)</h2>
                <FeaturesEditor features={settings.features || []} onChange={v => change('features', v)} onSave={() => save(['features'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'grants' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Grant Kartalari (Bosh sahifa)</h2>
                <ScholarshipCardsEditor
                  cards={settings.scholarshipCards || []}
                  onChange={v => change('scholarshipCards', v)}
                  onSave={() => save(['scholarshipCards'])}
                  saving={saving}
                  saved={saved}
                />
              </>
            )}
            {active === 'courses_page' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Kurslar Sahifasi</h2>
                <CoursesPageEditor
                  s={settings}
                  onChange={change}
                  onSave={() => save(['coursesHeroTitle','coursesHeroSubtitle','coursesHeroImage','coursesHighlights','coursesCtaTitle','coursesCtaSubtitle','coursesCtaPhone'])}
                  saving={saving}
                  saved={saved}
                />
              </>
            )}
            {active === 'gallery_page' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Galereya Sahifasi Hero</h2>
                <GalleryHeroEditor s={settings} onChange={change} onSave={() => save(['galleryHeroTitle','galleryHeroSubtitle','galleryHeroImage'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'blog_page' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Blog Sahifasi Hero</h2>
                <BlogHeroEditor s={settings} onChange={change} onSave={() => save(['blogHeroTitle','blogHeroSubtitle','blogHeroImage'])} saving={saving} saved={saved} />
              </>
            )}
            {active === 'contact' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Kontakt va Ijtimoiy Tarmoqlar</h2>
                <ContactEditor
                  s={settings}
                  onChange={change}
                  onSave={() => save(['phone','phone2','email','address','workingHours','mapLink','telegram','instagram','facebook','youtube','footerDescription'])}
                  saving={saving}
                  saved={saved}
                />
              </>
            )}
            {active === 'other' && (
              <>
                <h2 className="text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-100">Boshqa Bo'limlar</h2>
                <div className="space-y-3">
                  <LinkedSection label="Videolar"                     to="/admin/home-videos"  desc="Bosh sahifadagi video galereyani boshqarish" />
                  <LinkedSection label="FAQ — Savol-Javoblar"         to="/admin/faq"          desc="Tez-tez beriladigan savollarni qo'shish/o'chirish" />
                  <LinkedSection label="Sharhlar (Otalar fikri)"      to="/admin/testimonials" desc="O'quvchi ota-onalarining sharhlarini boshqarish" />
                  <LinkedSection label="Kurslar"                      to="/admin/courses"      desc="Kurslarni qo'shish, tahrirlash, o'chirish" />
                  <LinkedSection label="Blog / Yangiliklar"           to="/admin/blog"         desc="Maqola va yangiliklar" />
                  <LinkedSection label="Foto Galereya"                to="/admin/gallery"      desc="Rasmlarni yuklash va boshqarish" />
                  <LinkedSection label="Grantlar va Stipendiyalar"    to="/admin/scholarships" desc="Grant ma'lumotlarini yangilash" />
                  <LinkedSection label="Aloqa va Ijtimoiy Tarmoqlar"  to="/admin/settings"     desc="Telefon, email, manzil, Instagram, Telegram..." />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSiteEditor;
