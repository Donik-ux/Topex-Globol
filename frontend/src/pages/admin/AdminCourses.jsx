import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Plus, Edit, Trash2, Eye, EyeOff, ExternalLink } from 'lucide-react';
import api from '../../services/api';
import { fetchCourses } from '../../features/courses/coursesSlice';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { toast } from 'react-toastify';

const EMPTY_FORM = { title: '', description: '', shortDescription: '', level: 'beginner', price: 0, isFree: true, category: '' };

const AdminCourses = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { list: courses, loading } = useSelector((s) => s.courses);
  const { user } = useSelector((s) => s.auth);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    dispatch(fetchCourses({ limit: 50 }));
    api.get('/courses').then(() => {}).catch(() => {});
  }, [dispatch]);

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setModal(true); };
  const openEdit = (course) => {
    setEditing(course._id);
    setForm({
      title: course.title, description: course.description,
      shortDescription: course.shortDescription || '',
      level: course.level, price: course.price, isFree: course.isFree,
      category: course.category || '',
    });
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (editing) {
        await api.put(`/courses/${editing}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Course updated!');
      } else {
        await api.post('/courses', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Course created!');
      }
      setModal(false);
      dispatch(fetchCourses({ limit: 50 }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await api.delete(`/courses/${id}`);
      toast.success('Deleted!');
      dispatch(fetchCourses({ limit: 50 }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handlePublish = async (id) => {
    try {
      await api.patch(`/courses/${id}/publish`);
      dispatch(fetchCourses({ limit: 50 }));
    } catch (err) {
      toast.error('Failed');
    }
  };

  return (
    <>
      <Helmet><title>Courses – TOPEX Admin</title></Helmet>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px]" style={{ color: '#6e7681' }}>~/admin/</span>
              <span className="font-mono text-sm font-semibold" style={{ color: '#3fb950' }}>courses</span>
            </div>
            <p className="font-mono text-xs" style={{ color: '#6e7681' }}>{courses.length} ta kurs</p>
          </div>
          <Button onClick={openCreate} size="sm">
            <Plus size={16} /> {t('admin.create')}
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : (
          <div className="glass-card overflow-hidden">
            <table className="tm-table">
              <thead>
                <tr>
                  {['sarlavha', 'daraja', 'holat', "o'quvchilar", 'amal'].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id}>
                    <td>
                      <p className="text-[13px] font-medium" style={{ color: '#e6edf3' }}>{course.title}</p>
                      {course.category?.name && (
                        <p className="font-mono text-[10px] mt-0.5" style={{ color: '#6e7681' }}>{course.category.name}</p>
                      )}
                    </td>
                    <td>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded" style={{ background: '#21262d', color: '#8b949e', border: '1px solid #30363d' }}>
                        {t(`courses.level.${course.level}`)}
                      </span>
                    </td>
                    <td>
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[10px]"
                        style={course.isActive
                          ? { background: '#0d2e1a', color: '#3fb950', border: '1px solid #23863630' }
                          : { background: '#21262d', color: '#6e7681', border: '1px solid #30363d' }}
                      >
                        {course.isActive ? 'chop etilgan' : 'qoralama'}
                      </span>
                    </td>
                    <td className="muted font-mono text-[11px]">{course.enrollmentCount}</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handlePublish(course._id)}
                          className="p-1.5 rounded transition-colors"
                          title={course.isActive ? 'Yashirish' : 'Chop etish'}
                          style={{ color: course.isActive ? '#d29922' : '#3fb950' }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = course.isActive ? 'rgba(210,153,34,0.1)' : 'rgba(63,185,80,0.1)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          {course.isActive ? <EyeOff size={13} /> : <Eye size={13} />}
                        </button>
                        <a
                          href={`/courses/${course.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded transition-colors"
                          style={{ color: '#6e7681' }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#58a6ff'; e.currentTarget.style.background = 'rgba(88,166,255,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                          title="Saytda ko'rish"
                        >
                          <ExternalLink size={13} />
                        </a>
                        <button
                          onClick={() => openEdit(course)}
                          className="p-1.5 rounded transition-colors"
                          style={{ color: '#6e7681' }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#58a6ff'; e.currentTarget.style.background = 'rgba(88,166,255,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(course._id)}
                          className="p-1.5 rounded transition-colors"
                          style={{ color: '#6e7681' }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#f85149'; e.currentTarget.style.background = 'rgba(248,81,73,0.1)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#6e7681'; e.currentTarget.style.background = 'transparent'; }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Course' : 'Create Course'} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required minLength={5} />
          <div className="space-y-1">
            <label className="block text-sm font-medium text-accent">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="input-field resize-none" required minLength={20} />
          </div>
          <Input label="Short Description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} maxLength={300} />
          <div className="space-y-1">
            <label className="block text-sm font-medium text-accent">Kategoriya</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" required>
              <option value="">-- Kategoriya tanlang --</option>
              <option value="Dasturlash">Dasturlash</option>
              <option value="Marketing va Agrobiznes">Marketing va Agrobiznes</option>
              <option value="Kompyuter Grafikasi">Kompyuter Grafikasi</option>
              <option value="Bank Nazoratchisi">Bank Nazoratchisi</option>
              <option value="Mehmonxona Boshqaruvi">Mehmonxona Boshqaruvi</option>
              <option value="Raqamli Axborotlar Analitigi">Raqamli Axborotlar Analitigi</option>
              <option value="Laborant-Analitik">Laborant-Analitik</option>
              <option value="Dorivor O'simliklar Laboranti">Dorivor O'simliklar Laboranti</option>
              <option value="Boshqa">Boshqa</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-accent">Daraja</label>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input-field">
                <option value="beginner">Boshlang'ich</option>
                <option value="intermediate">O'rta</option>
                <option value="advanced">Yuqori</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-sm font-medium text-accent">Narx (so'm)</label>
              <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} min={0} className="input-field" />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isFree} onChange={(e) => setForm({ ...form, isFree: e.target.checked })} className="rounded" />
            <span className="text-accent text-sm">Free course</span>
          </label>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setModal(false)}>{t('common.cancel')}</Button>
            <Button type="submit" loading={saving}>{t('common.save')}</Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default AdminCourses;
