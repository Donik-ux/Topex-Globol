import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  BookOpen, GraduationCap, ArrowRight,
  Code, TrendingUp, Palette, ShieldCheck, Hotel, BarChart3, FlaskConical, Sprout,
  Star, Award, Users, Globe, Cpu, Music, Camera, X,
} from 'lucide-react';
import { fetchCourses, setFilters } from '../features/courses/coursesSlice';
import CourseCard from '../components/common/CourseCard';
import Spinner from '../components/ui/Spinner';
import api from '../services/api';

const API_URL = import.meta.env.VITE_API_URL || '';

const ICON_MAP = {
  Code, TrendingUp, Palette, ShieldCheck, Hotel, BarChart3, FlaskConical, Sprout,
  BookOpen, Star, Award, Users, Globe, Cpu, Music, Camera,
};

const resolveImg = (url) => {
  if (!url) return '';
  if (url.startsWith('http') || url.startsWith('/assets')) return url;
  return `${API_URL}${url}`;
};

const up = (delay = 0) => ({
  initial:     { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true },
  transition:  { duration: 0.5, ease: 'easeOut', delay },
});

const DEFAULT_HIGHLIGHTS = [
  { img: '/assets/icons/icon-02.jpg', title: 'Kimyo',       students: '120+' },
  { img: '/assets/icons/icon-04.jpg', title: 'Adabiyot',    students: '85+' },
  { img: '/assets/icons/icon-06.jpg', title: 'Olimpiadalar', students: '200+' },
  { img: '/assets/icons/icon-08.jpg', title: 'Tadqiqot',    students: '60+' },
];

const DEFAULT_SUBJECTS = [
  { icon: Code,        name: 'Dasturlash',                   desc: 'Kod yozishdan tortib, murakkab tizimlar yaratishgacha.', img: '/assets/images/DSC00827.jpg',       duration: '2 yil', features: ['Frontend & Backend', 'Mobil ilovalar', 'Portfolio yaratish'] },
  { icon: TrendingUp,  name: 'Marketing va Agrobiznes',      desc: "Zamonaviy savdo san'ati va agrar soha menejmenti.",      img: '/assets/images/DSC00912.jpg',       duration: '2 yil', features: ['SMM & Brending', 'Bozor tahlili', 'Eksport-import'] },
  { icon: Palette,     name: 'Kompyuter Grafikasi',          desc: '3D modellashtirish, brending va vizual kontent.',        img: '/assets/images/DSC01093.jpg',       duration: '2 yil', features: ['Adobe Photoshop/Illustrator', '3D Blender', 'Motion dizayn'] },
  { icon: ShieldCheck, name: 'Bank Nazoratchisi',            desc: 'Moliya tizimi xavfsizligi va audit mutaxassisi.',        img: '/assets/famali-photo/DSC00875.jpg', duration: '2 yil', features: ['Kredit tahlili', 'Xavfsizlik tizimlari', 'Bank auditi'] },
  { icon: Hotel,       name: 'Mehmonxona Boshqaruvi',        desc: "Xalqaro servis va mehmondo'stlik san'ati.",              img: '/assets/famali-photo/DSC00954.jpg', duration: '2 yil', features: ['Service Management', 'Event planning', 'Xorijiy tillar'] },
  { icon: BarChart3,   name: 'Raqamli Axborotlar Analitigi', desc: "Ma'lumotlar tahlili va biznes-bashorat.",                img: '/assets/famali-photo/DSC00955.jpg', duration: '2 yil', features: ['Big Data', 'Excel & SQL', 'Biznes strategiya'] },
  { icon: FlaskConical,name: 'Laborant-Analitik',            desc: 'Tibbiy va sanoat tahlillari ustasi.',                   img: '/assets/famali-photo/DSC00964.jpg', duration: '2 yil', features: ['Kimyoviy tahlil', 'Sanoat laboratoriyasi', 'Sifat nazorati'] },
  { icon: Sprout,      name: "Dorivor O'simliklar Laboranti",desc: 'Farmatsevtika va fitoterapiya sirlari.',                 img: '/assets/famali-photo/DSC00980.jpg', duration: '2 yil', features: ['Botanika', 'Dori tayyorlash', 'Fitoterapiya'] },
];

const CoursesPage = () => {
  const dispatch = useDispatch();
  const { list, loading, meta, filters } = useSelector((s) => s.courses);
  const [selected, setSelected] = useState(null);
  const [settings, setSettings] = useState(null);
  const [dbSubjects, setDbSubjects] = useState([]);
  const [dbHighlights, setDbHighlights] = useState([]);

  useEffect(() => {
    dispatch(fetchCourses(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    api.get('/settings').then(r => {
      const d = r.data.data;
      if (!d) return;
      setSettings(d);
      if (d.subjects?.length > 0) {
        const normalized = d.subjects.map(sub => ({
          ...sub,
          img: resolveImg(sub.imgUrl || sub.img || ''),
          icon: sub.icon || ICON_MAP[sub.iconName] || BookOpen,
          features: Array.isArray(sub.features)
            ? sub.features
            : (sub.features || '').split(',').map(f => f.trim()).filter(Boolean),
        }));
        setDbSubjects(normalized);
      }
      if (d.coursesHighlights?.length > 0) setDbHighlights(d.coursesHighlights);
    }).catch(() => {});
  }, []);

  const handlePage = (page) => dispatch(setFilters({ page }));

  const displaySubjects  = dbSubjects.length  > 0 ? dbSubjects  : DEFAULT_SUBJECTS;
  const displayHighlights = dbHighlights.length > 0 ? dbHighlights : DEFAULT_HIGHLIGHTS;

  return (
    <>
      <Helmet>
        <title>Kurslar – Topex Texnikumi</title>
        <meta name="description" content="Topex texnikumidagi barcha o'quv kurslari va fanlar ro'yxati." />
      </Helmet>

      {/* ── Hero ── */}
      <section className="bg-hero-bg py-16 md:py-20">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...up(0)}>
              <div className="inline-flex items-center gap-2 bg-blue/10 text-blue rounded-full
                              px-4 py-2 text-sm font-semibold mb-6">
                <GraduationCap size={15} /> O'quv kurslari
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-navy leading-[1.1] mb-5">
                {settings?.coursesHeroTitle || (
                  <>Barcha <span className="text-blue">kurslar</span><br />va yo'nalishlar</>
                )}
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed">
                {settings?.coursesHeroSubtitle || "10-sinfdan 11-sinfgacha bo'lgan barcha fanlar bo'yicha chuqurlashtirilgan ta'lim dasturlari."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity:0, x:30 }}
              animate={{ opacity:1, x:0 }}
              transition={{ duration:0.7, ease:'easeOut', delay:0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <img
                  src={settings?.coursesHeroImage ? resolveImg(settings.coursesHeroImage) : '/assets/images/DSC01036.jpg'}
                  alt="Topex o'quvchilari"
                  className="w-full rounded-3xl shadow-lg object-cover max-h-[420px]"
                />
                <motion.div
                  animate={{ y:[0,-8,0] }}
                  transition={{ duration:3, repeat:Infinity }}
                  className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg p-4
                               border border-gray-100 flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-blue-faint rounded-xl flex items-center justify-center">
                    <BookOpen size={20} className="text-blue" />
                  </div>
                  <div>
                    <p className="text-navy font-bold text-sm">600+ O'quvchi</p>
                    <p className="text-gray-400 text-xs">Faol ta'limda</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Faculties ── */}
      <section className="sec relative bg-[#F8FAFF] overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-coral/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>

        <div className="wrap relative z-10">
          <div className="text-center mb-16">
            <motion.span {...up(0)} className="lbl inline-block px-4 py-1.5 bg-blue/10 rounded-full mb-4">
              O'QUV YO'NALISHLARI
            </motion.span>
            <motion.h2 {...up(0.1)} className="text-4xl md:text-5xl font-black text-navy mb-5">
              Bizning <span className="text-blue">fakultetlar</span>
            </motion.h2>
            <motion.p {...up(0.2)} className="sub text-lg max-w-2xl mx-auto text-gray-500">
              Zamonaviy kasblarni egallash uchun mo'ljallangan chuqurlashtirilgan yo'nalishlar.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displaySubjects.map((sub, i) => {
              const Icon = sub.icon || ICON_MAP[sub.iconName] || BookOpen;
              const subImg = sub.img || resolveImg(sub.imgUrl || '');
              return (
                <motion.div {...up(i * 0.1)} key={sub.id || sub.name || i} className="group relative h-full">
                  <div className="absolute inset-0 bg-blue-grad opacity-0 group-hover:opacity-100 rounded-[2rem] blur-xl transition-all duration-500 scale-90"></div>
                  <div className="relative h-full bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-blue/5 hover:-translate-y-2 transition-all duration-500 flex flex-col overflow-hidden">
                    {subImg ? (
                      <div
                        className="relative h-40 sm:h-48 w-full overflow-hidden flex-shrink-0 cursor-pointer group/img"
                        onClick={() => setSelected(sub)}
                      >
                        <img src={subImg} alt={sub.name} className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent"></div>
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                          <span className="text-white text-sm font-bold bg-blue/90 px-6 py-2.5 rounded-full shadow-lg flex items-center gap-2">
                            <BookOpen size={16} /> Batafsil ma'lumot
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                          <Icon size={24} strokeWidth={2} />
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 pb-0 flex flex-col items-center flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-blue mb-2 group-hover:bg-blue group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue/30 group-hover:scale-110 transition-all duration-300">
                          <Icon size={28} strokeWidth={2} />
                        </div>
                      </div>
                    )}
                    <div className={`p-6 flex flex-col flex-grow ${!subImg ? 'items-center text-center' : ''}`}>
                      <h3 className={`text-navy font-bold text-[17px] mb-3 leading-snug group-hover:text-blue transition-colors ${!subImg ? 'mt-2' : ''}`}>{sub.name}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mt-auto">{sub.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Courses grid ── */}
      {(loading || list.length > 0) && (
        <section className="sec bg-white">
          <div className="wrap">
            {loading ? (
              <div className="flex justify-center py-20"><Spinner size="lg" /></div>
            ) : (
              <>
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {list.map((course, i) => (
                    <motion.div
                      key={course._id}
                      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    >
                      <CourseCard course={course} index={i} />
                    </motion.div>
                  ))}
                </motion.div>

                {meta && meta.pages > 1 && (
                  <div className="flex justify-center gap-2 mt-12">
                    {[...Array(meta.pages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => handlePage(i + 1)}
                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                          filters.page === i + 1
                            ? 'bg-navy text-white shadow-card'
                            : 'bg-gray-100 text-navy hover:bg-gray-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="sec-mid py-14">
        <div className="wrap">
          <motion.div
            {...up(0)}
            className="bg-navy rounded-3xl p-10 md:p-14 flex flex-col md:flex-row
                       items-center justify-between gap-8"
          >
            <div>
              <span className="lbl text-coral">QABUL</span>
              <h2 className="text-3xl font-black text-white mb-3">
                {settings?.coursesCtaTitle || (<>Farzandingizni<br />Topexga yozing!</>)}
              </h2>
              <p className="text-white/55">
                {settings?.coursesCtaSubtitle || "Ariza qoldiring — biz siz bilan bog'lanamiz"}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <a href={`tel:${settings?.coursesCtaPhone || '+998909898447'}`} className="btn-coral text-base px-8 py-4 whitespace-nowrap">
                Qo'ng'iroq qilish
              </a>
              <a href="/" className="btn-outline text-base px-8 py-4 whitespace-nowrap border-white text-white hover:bg-white hover:text-navy">
                Bosh sahifa <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selected && (() => {
          const SelIcon = selected.icon || ICON_MAP[selected.iconName] || BookOpen;
          const selImg  = selected.img || resolveImg(selected.imgUrl || '');
          const selFeatures = Array.isArray(selected.features)
            ? selected.features
            : (selected.features || '').split(',').map(f => f.trim()).filter(Boolean);
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
              onClick={() => setSelected(null)}
            >
              <button
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
                onClick={() => setSelected(null)}
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="max-w-4xl w-full bg-white rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
                onClick={e => e.stopPropagation()}
              >
                <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                  <img src={selImg} alt={selected.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent md:hidden"></div>
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col bg-white">
                  <div className="w-16 h-16 rounded-2xl bg-blue/10 flex items-center justify-center text-blue mb-6">
                    <SelIcon size={32} strokeWidth={2} />
                  </div>
                  <h2 className="text-navy text-3xl font-black mb-4">{selected.name}</h2>
                  <p className="text-gray-500 text-lg leading-relaxed mb-8">{selected.desc}</p>

                  <div className="mt-auto space-y-4">
                    <div className="flex items-center gap-3 text-sm font-medium text-navy bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <GraduationCap size={20} className="text-blue" />
                      <span>O'qish muddati: <span className="font-bold">{selected.duration} (10-11 sinflar)</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium text-navy bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <TrendingUp size={20} className="text-coral" />
                      <div className="flex flex-wrap gap-1">
                        {selFeatures.map((f, i) => (
                          <span key={i} className="after:content-[','] last:after:content-[''] mr-1">{f}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelected(null);
                      document.getElementById('ariza')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn-blue w-full mt-8 py-4 text-base"
                  >
                    Ariza qoldirish
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </>
  );
};

export default CoursesPage;
