import { useEffect, useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL || '';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight, CheckCircle2, Plus, Minus,
  Users, Award, Star, GraduationCap, BookOpen,
  Phone, Mail, MapPin, Clock, ChevronRight, Play,
  Code, TrendingUp, Palette, ShieldCheck, Hotel, BarChart3, FlaskConical, Sprout, X,
  Cpu, Music, Camera, Globe,
} from 'lucide-react';

const ICON_MAP = { Code, TrendingUp, Palette, ShieldCheck, Hotel, BarChart3, FlaskConical, Sprout, BookOpen, Star, Award, Users, Globe, Cpu, Music, Camera };
import { fetchCourses } from '../features/courses/coursesSlice';
import { fetchArticles } from '../features/blog/blogSlice';
import CourseCard from '../components/common/CourseCard';
import ArticleCard from '../components/common/ArticleCard';
import Spinner from '../components/ui/Spinner';
import api from '../services/api';

/* ─── animation helper ─────────────────────────────────── */
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

/* ─── Static data ───────────────────────────────────────── */
const STATS = [
  { val: '600+',  lbl: "O'quvchi",       icon: Users },
  { val: '3+',    lbl: "Filial",          icon: MapPin },
  { val: '50+',   lbl: "Mutaxassis",     icon: Award },
  { val: '10–11',  lbl: "Sinflar",         icon: GraduationCap },
];

const SUBJECTS = [
  { 
    icon: Code,           
    name: 'Dasturlash',                    
    desc: 'Kod yozishdan tortib, murakkab tizimlar yaratishgacha.', 
    img: '/assets/images/DSC00827.jpg',
    duration: '2 yil',
    features: ['Frontend & Backend', 'Mobil ilovalar', 'Portfolio yaratish']
  },
  { 
    icon: TrendingUp,     
    name: 'Marketing va Agrobiznes',       
    desc: "Zamonaviy savdo san'ati va agrar soha menejmenti.", 
    img: '/assets/images/DSC00912.jpg',
    duration: '2 yil',
    features: ['SMM & Brending', 'Bozor tahlili', 'Eksport-import']
  },
  { 
    icon: Palette,        
    name: 'Kompyuter Grafikasi',           
    desc: '3D modellashtirish, brending va vizual kontent.', 
    img: '/assets/images/DSC01093.jpg',
    duration: '2 yil',
    features: ['Adobe Photoshop/Illustrator', '3D Blender', 'Motion dizayn']
  },
  { 
    icon: ShieldCheck,    
    name: 'Bank Nazoratchisi',             
    desc: 'Moliya tizimi xavfsizligi va audit mutaxassisi.', 
    img: '/assets/famali-photo/DSC00875.jpg',
    duration: '2 yil',
    features: ['Kredit tahlili', 'Xavfsizlik tizimlari', 'Bank auditi']
  },
  { 
    icon: Hotel,          
    name: 'Mehmonxona Boshqaruvi',         
    desc: "Xalqaro servis va mehmondo'stlik san'ati.", 
    img: '/assets/famali-photo/DSC00954.jpg',
    duration: '2 yil',
    features: ['Service Management', 'Event planning', 'Xorijiy tillar']
  },
  { 
    icon: BarChart3,      
    name: 'Raqamli Axborotlar Analitigi',   
    desc: "Ma'lumotlar tahlili va biznes-bashorat.",
    img: '/assets/famali-photo/DSC00955.jpg',
    duration: '2 yil',
    features: ['Big Data', 'Excel & SQL', 'Biznes strategiya']
  },
  { 
    icon: FlaskConical,   
    name: 'Laborant-Analitik',             
    desc: 'Tibbiy va sanoat tahlillari ustasi.', 
    img: '/assets/famali-photo/DSC00964.jpg',
    duration: '2 yil',
    features: ['Kimyoviy tahlil', 'Sanoat laboratoriyasi', 'Sifat nazorati']
  },
  { 
    icon: Sprout,         
    name: "Dorivor O'simliklar Laboranti",
    desc: 'Farmatsevtika va fitoterapiya sirlari.', 
    img: '/assets/famali-photo/DSC00980.jpg',
    duration: '2 yil',
    features: ['Botanika', 'Dori tayyorlash', 'Fitoterapiya']
  },
];

const VIDEOS = [
  { src: '/assets/images/AQM2loG1aPrNuG2FTRwfoI0IVFG5Q0Sj3Ru3sDUJa8MTtZGtFt3NfdibVyfBr08.mp4', title: 'Amaliy darslar' },
  { src: '/assets/images/AQNVohQJLVps32Fjk5QM6GotJ1A2VROgEZbGgigO7EqoawCIRlrzwPEblUpONxr.mp4', title: 'Tadbirlar' },
  { src: '/assets/images/AQOg3sZQMrzC4wXOlnIa_Q4_3rhnd0iUd1hCvLkg_e5XHST8RTuI_ycE8hdNHSa.mp4', title: 'Oromgoh' },
  { src: '/assets/images/AQPNyI22OTZPaXj3NUGSKD3kFs6bzqdxkodds_uuUV0Lwq0eDy_WaArlTHUMil96DCvNrrnHjCT.mp4', title: 'Dars jarayoni' },
  { src: '/assets/images/AQPTt2KL3eeR5E_oD0skwnKQNJposlGgzp0MHWhSu2_2znBnZoj98qXDJk8cqrf.mp4', title: 'Bitiruv kechasi' },
];




const EXTRAS = [
  "IT va Robototexnika",
  "Ingliz tili (IELTS tayyorlov)",
  "Matematika olimpiadasi",
  "Shaxmat",
  "Stol tennisi",
  "Ijodiy to'garaklar",
];

const FEATURES = [
  {
    title: "Tajribali o'qituvchilar",
    desc: "Har bir fandan yuqori malakali va tajribali pedagoglar jamoasi",
    bg: 'bg-blue/8', col: 'text-blue',
  },
  {
    title: "Zamonaviy sinf xonalar",
    desc: "Eng zamonaviy jihozlar, laboratoriya va multimedia vositalari",
    bg: 'bg-teal/10', col: 'text-teal-dark',
  },
  {
    title: "Individual yondashuv",
    desc: "Har bir o'quvchiga alohida e'tibor va o'quv rejasi",
    bg: 'bg-coral/8', col: 'text-coral-dark',
  },
  {
    title: "Olimpiada natijalari",
    desc: "Respublika va xalqaro olimpiadalarda yuksak yutuqlar",
    bg: 'bg-blue/8', col: 'text-blue',
  },
];

const STATIC_SCHOLARSHIP_CARDS = [
  { title: 'SAT 1200+',       subtitle: '',            amount: '2 MLN',    amountUnit: "so'm", badge: "Deyarli bepul o'qish", colorType: 'blue' },
  { title: 'Chet tili C1',    subtitle: 'IELTS 7.0+',  amount: '1 MLN',    amountUnit: "so'm", badge: 'Katta chegirma',       colorType: 'teal' },
  { title: 'Chet tili B2',    subtitle: 'IELTS 5.5-6.5', amount: '500 MING', amountUnit: "so'm", badge: 'Stipendiya',          colorType: 'blue2' },
  { title: 'Fan sertifikati', subtitle: 'B+ darajasi', amount: '500 MING', amountUnit: "so'm", badge: 'Stipendiya',           colorType: 'coral' },
];

const SC_COLORS = {
  blue:  { grad: 'bg-blue-grad',  shadow: 'shadow-blue/5',  iconBg: 'from-blue to-blue-dark',        iconShadow: 'shadow-blue/30',  amtColor: 'text-blue',      badgeCls: 'text-coral bg-coral/10',    Icon: Award },
  teal:  { grad: 'bg-teal-grad',  shadow: 'shadow-teal/5',  iconBg: 'from-teal-400 to-teal-600',     iconShadow: 'shadow-teal/30',  amtColor: 'text-teal-600',  badgeCls: 'text-teal-700 bg-teal-100', Icon: Star },
  blue2: { grad: 'bg-blue-grad',  shadow: 'shadow-blue/5',  iconBg: 'from-blue-400 to-blue-600',     iconShadow: 'shadow-blue/30',  amtColor: 'text-blue',      badgeCls: 'text-blue bg-blue/10',      Icon: BookOpen },
  coral: { grad: 'bg-coral-grad', shadow: 'shadow-coral/5', iconBg: 'from-coral to-coral-dark',      iconShadow: 'shadow-coral/30', amtColor: 'text-coral',     badgeCls: 'text-coral bg-coral/10',    Icon: CheckCircle2 },
};

const STATIC_FAQS = [
  { _id: 'f1', question: "Diplom davlat namunasidagimi?", answer: "Ha, bitiruvchilarga davlat namunasidagi diplom beriladi." },
  { _id: 'f2', question: "O'qish narxi qancha?", answer: "Oylik to'lov 2 500 000 so'm (yiliga 10 oy)." },
  { _id: 'f3', question: "Grantlar bormi?", answer: "Ha, bizda jami 1 milliard so'mlik grant fondi mavjud." },
];

const STATIC_REVIEWS = [
  { _id: 'r1', name: 'Zulfiya Xasanova', role: "9-sinf o'quvchisining onasi", avatar: '/assets/posts/avatar-02.jpg', text: "Topex texnikumiga o'tganidan beri o'g'lim matematika va fizikadan sezilarli yutuqlar ko'rsatyapti. O'qituvchilar juda mehribon va tajribali.", rating: 5 },
  { _id: 'r2', name: 'Behruz Toshmatov', role: '11-sinf bitiruvchisi', avatar: '/assets/posts/avatar-01.jpg', text: "Topexda o'qigan 3 yilim hayotimning eng foydali davri bo'ldi. Olimpiadada birinchi o'rin oldim va universitetga kirish oson bo'ldi.", rating: 5 },
  { _id: 'r3', name: 'Nilufar Rahimova', role: "6-sinf o'quvchisining otasi", avatar: '/assets/posts/avatar-02.jpg', text: "Individual yondashuv va zamonaviy usullar tufayli qizimning o'zlashtirishi keskin yaxshilandi. Texnikum bilan juda mamnunmiz.", rating: 5 },
];

/* ─── Accordion item ─────────────────────────────────────── */
const Acc = ({ q, a, dark }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={dark ? 'faq-row' : 'acc-row'}>
      <button className={dark ? 'faq-btn' : 'acc-btn'} onClick={() => setOpen(v => !v)}>
        <span>{q}</span>
        <span className="ml-4 flex-shrink-0">
          {open ? <Minus size={17} /> : <Plus size={17} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className={`pb-4 text-sm leading-relaxed ${dark ? 'text-white/65' : 'text-gray-500'}`}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PremiumAcc = ({ q, a, index }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`border border-gray-200/80 rounded-[1.5rem] bg-white/60 backdrop-blur-md overflow-hidden transition-all duration-300 ${open ? 'shadow-xl shadow-blue/5 border-blue/30 bg-white' : 'hover:border-blue/40 hover:bg-white hover:shadow-md'}`}
    >
      <button 
        className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none group" 
        onClick={() => setOpen(v => !v)}
      >
        <span className={`font-extrabold text-[15px] sm:text-base pr-4 transition-colors ${open ? 'text-blue' : 'text-navy group-hover:text-blue'}`}>{q}</span>
        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open ? 'bg-blue text-white rotate-180' : 'bg-gray-100 text-gray-500 group-hover:bg-blue/10 group-hover:text-blue'}`}>
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2">
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-4"></div>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                {a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ─── Page ───────────────────────────────────────────────── */
const HomePage = () => {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const { list: courses, loading: cLoad } = useSelector(s => s.courses);
  const { list: articles, loading: aLoad } = useSelector(s => s.blog);
  const [form, setForm] = useState({ name: '', phone: '', grade: '10' });
  const [faqs, setFaqs] = useState(STATIC_FAQS);
  const [reviews, setReviews] = useState(STATIC_REVIEWS);
  const [settings, setSettings] = useState(null);
  const [homeVideos, setHomeVideos] = useState([]);
  const [dbSubjects, setDbSubjects] = useState([]);
  const [dbExtras, setDbExtras] = useState([]);
  const [dbFeatures, setDbFeatures] = useState([]);
  const [dbScholarshipCards, setDbScholarshipCards] = useState([]);

  useEffect(() => {
    dispatch(fetchCourses({ limit: 6 }));
    dispatch(fetchArticles({ limit: 3 }));
    api.get('/faq').then(r => { if (r.data.data?.length) setFaqs(r.data.data); }).catch(() => {});
    api.get('/testimonials').then(r => { if (r.data.data?.length) setReviews(r.data.data); }).catch(() => {});
    api.get('/settings').then(r => {
      const d = r.data.data;
      if (d) {
        setSettings(d);
        if (d.subjects?.length > 0)         setDbSubjects(d.subjects);
        if (d.extras?.length > 0)            setDbExtras(d.extras);
        if (d.features?.length > 0)          setDbFeatures(d.features);
        if (d.scholarshipCards?.length > 0)  setDbScholarshipCards(d.scholarshipCards);
      }
    }).catch(() => {});
    api.get('/home-videos').then(r => { if (Array.isArray(r.data.data)) setHomeVideos(r.data.data); }).catch(() => {});
  }, [dispatch]);

  const displaySubjects        = dbSubjects.length        > 0 ? dbSubjects        : SUBJECTS;
  const displayExtras          = dbExtras.length          > 0 ? dbExtras          : EXTRAS;
  const displayFeatures        = dbFeatures.length        > 0 ? dbFeatures        : FEATURES;
  const displayScholarshipCards = dbScholarshipCards.length > 0 ? dbScholarshipCards : STATIC_SCHOLARSHIP_CARDS;

  const displayVideos = homeVideos.length > 0
    ? homeVideos.map(v => ({
        src: v.url?.startsWith('http') ? v.url : `${API_URL}${v.url}`,
        title: v.title,
      }))
    : VIDEOS;

  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    try {
      setSubmitting(true);
      await api.post('/applications', {
        fullName: form.name,
        phone: form.phone,
        grade: form.grade,
      });
      alert(`Rahmat, ${form.name}! Arizangiz qabul qilindi. Tez orada bog'lanamiz.`);
      setForm({ name: '', phone: '', grade: '10' });
    } catch (err) {
      alert(err?.response?.data?.message || 'Ariza yuborishda xatolik. Qayta urinib ko\'ring.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Topex Texnikumi – Sifatli Ta'lim, 10–11 Sinflar</title>
        <meta name="description" content="Topex – Toshkent, Chilonzor tumanidagi zamonaviy xususiy texnikum. 10-11 sinflar. Tajribali o'qituvchilar, olimpiada natijalari." />
      </Helmet>

      {/* ══ 1. HERO ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white">
        {/* Background Image with transparency */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url('${settings?.heroBgImage ? (settings.heroBgImage.startsWith('/assets') ? settings.heroBgImage : `${API_URL}${settings.heroBgImage}`) : '/assets/images/DSC01093.jpg'}')` }}
        ></div>

        {/* Readability Overlay */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"></div>

        <div className="wrap relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[90vh] py-14 lg:py-0">

            {/* Left */}
            <motion.div {...up(0)}>
              <span className="lbl">TOPEX TEXNIKUMI –</span>
              <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-black text-navy leading-[1.1] mb-5 whitespace-pre-line">
                {settings?.heroTitle || (<>Kelajak kasbini<br />bugun egallang —<br />Repetitorsiz va<br /><span className="text-blue">Sifatli ta'lim!</span></>)}
              </h1>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md mb-8">
                {settings?.heroSubtitle || "Topex Texnikumida zamonaviy yo'nalishlar, amaliy tajriba va oylik 2 000 000 so'mgacha stipendiya olish imkoniyati."}
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                <button onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior:'smooth' })}
                  className="btn-coral">
                  {settings?.heroBtn || "Yo'nalishlarni ko'rish"} <ArrowRight size={18} />
                </button>
                <button onClick={() => document.getElementById('ariza')?.scrollIntoView({ behavior:'smooth' })}
                  className="btn-outline">
                  Grant uchun ro'yxatdan o'tish
                </button>
              </div>
              <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-200">
                {STATS.slice(0,3).map(({ val, lbl }) => (
                  <div key={lbl}>
                    <p className="text-2xl font-black text-navy">{val}</p>
                    <p className="text-gray-500 text-sm">{lbl}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right – hero image */}
            <motion.div
              initial={{ opacity:0, x:40 }}
              animate={{ opacity:1, x:0 }}
              transition={{ duration:0.7, ease:'easeOut', delay:0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <img
                  src={settings?.heroImage ? (settings.heroImage.startsWith('/assets') ? settings.heroImage : `${API_URL}${settings.heroImage}`) : '/assets/posts/smm-01.jpg'}
                  alt="Topex Texnikumi o'quvchisi"
                  className="w-full max-w-[520px] ml-auto rounded-3xl shadow-lg object-cover"
                />
                {/* Floating badge */}
                <motion.div
                  animate={{ y:[0,-10,0] }} transition={{ duration:3, repeat:Infinity }}
                  className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-lg p-4
                               border border-gray-100 flex items-center gap-3"
                >
                  <div className="w-11 h-11 bg-blue-faint rounded-xl flex items-center justify-center">
                    <GraduationCap size={22} className="text-blue" />
                  </div>
                  <div>
                    <p className="text-navy font-bold text-sm">10–11 sinflar</p>
                    <p className="text-gray-500 text-xs">Qabul ochiq</p>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y:[0,8,0] }} transition={{ duration:2.5, repeat:Infinity, delay:0.5 }}
                  className="absolute -top-4 right-4 bg-white rounded-2xl shadow-lg px-4 py-3
                               border border-gray-100"
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    {[1,2,3,4,5].map(i=>(
                      <Star key={i} size={12} className="fill-coral text-coral" />
                    ))}
                  </div>
                  <p className="text-navy text-xs font-semibold">600+ o'quvchi</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ 2. STATS BAR ══════════════════════════════════════ */}
      <section className="bg-navy-grad py-10">
        <div className="wrap">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x divide-white/10">
            {[
              { val: settings?.statsStudents || STATS[0].val, lbl: STATS[0].lbl, icon: STATS[0].icon },
              { val: settings?.statsBranches || STATS[1].val, lbl: STATS[1].lbl, icon: STATS[1].icon },
              { val: settings?.statsTeachers || STATS[2].val, lbl: STATS[2].lbl, icon: STATS[2].icon },
              { val: settings?.statsGrades || STATS[3].val, lbl: STATS[3].lbl, icon: STATS[3].icon },
            ].map(({ val, lbl, icon:Icon }, i) => (
              <motion.div {...up(i*0.07)} key={lbl} className="flex flex-col items-center text-center py-2 px-4">
                <Icon size={26} className="text-coral mb-3" />
                <p className="text-white font-black text-3xl">{val}</p>
                <p className="text-white/55 text-sm mt-1">{lbl}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. TOPEX HAQIDA ══════════════════════════════════ */}
      <section className="sec bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Image */}
            <motion.div {...up(0)} className="order-2 lg:order-1 relative">
              <img
                src={settings?.aboutImage ? (settings.aboutImage.startsWith('/assets') ? settings.aboutImage : `${API_URL}${settings.aboutImage}`) : '/assets/posts/smm-03.jpg'}
                alt="Topex texnikum o'quv muhiti"
                className="w-full rounded-3xl shadow-lg object-cover max-h-[460px]"
              />
              <div className="absolute -bottom-5 -right-5 bg-blue rounded-2xl shadow-blue p-5 text-white text-center">
                <p className="font-black text-2xl">topex.uz</p>
                <p className="text-white/70 text-xs mt-0.5">Rasmiy sayt</p>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div {...up(0.15)} className="order-1 lg:order-2">
              <span className="lbl">TOPEX HAQIDA</span>
              <h2 className="h2 mb-5">
                {settings?.aboutTitle || (
                  <>Toshkentning <span className="text-blue">zamonaviy</span><br />xususiy texnikumi</>
                )}
              </h2>
              <div className="text-gray-500 leading-relaxed mb-7 whitespace-pre-wrap">
                {settings?.aboutText || (
                  <>
                    <p className="mb-4">
                      Topex texnikumi — Toshkent shahrining Chilonzor tumanida 2022-yildan
                      beri faoliyat ko'rsatayotgan zamonaviy xususiy texnikum. Biz 600 dan
                      ortiq o'quvchiga yuqori sifatli ta'lim berib kelmoqdamiz.
                    </p>
                    <p>
                      Tajribali pedagoglar jamoasi, zamonaviy sinf xonalar, individual
                      yondashuv va olimpiadaga tayyorlash dasturlari orqali har bir
                      o'quvchining potensialini ochib beramiz.
                    </p>
                  </>
                )}
              </div>
              <div className="space-y-3 mb-8">
                {[
                  "10-sinfdan 11-sinfgacha ta'lim",
                  "Respublika olimpiadalarida yuqori natijalar",
                  "Zamonaviy laboratoriya va IT xonalar",
                  "Sinfdan tashqari to'garaklar va faoliyatlar",
                ].map(t => (
                  <div key={t} className="flex items-start gap-3">
                    <CheckCircle2 size={17} className="text-blue mt-0.5 flex-shrink-0" />
                    <span className="text-navy text-sm font-medium">{t}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => document.getElementById('ariza')?.scrollIntoView({ behavior:'smooth' })}
                className="btn-blue"
              >
                Ariza yuborish <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>



      {/* ══ VIDEO GALEREYA ═════════════════════════════════ */}
      <section className="sec bg-white pb-0">
        <div className="wrap">
          <div className="text-center mb-12">
            <motion.span {...up(0)} className="lbl">VIDEO GALEREYA</motion.span>
            <motion.h2 {...up(0.1)} className="h2">Bizning hayotimizdan <span className="text-blue">lavhalar</span></motion.h2>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-hide px-4">
            {displayVideos.map((vid, i) => (
              <motion.div 
                key={i} 
                {...up(i * 0.1)}
                className="min-w-[260px] md:min-w-[320px] aspect-[4/5] relative group rounded-[2rem] overflow-hidden snap-center bg-gray-100 shadow-2xl shadow-blue/5 border border-white/50"
              >
                <video 
                  src={vid.src} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  muted 
                  loop 
                  playsInline
                  onMouseOver={e => e.target.play()} 
                  onMouseOut={e => { e.target.pause(); e.target.currentTime = 0; }}
                />
                <div 
                  className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center cursor-pointer"
                  onClick={() => setActiveVideo(vid)}
                >
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-500 shadow-2xl">
                    <Play className="text-white fill-white ml-1" size={28} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                  <p className="text-white font-black text-lg md:text-xl tracking-tight leading-tight">{vid.title}</p>
                  <p className="text-white/60 text-xs mt-1 uppercase tracking-widest font-bold">Topex Hayoti</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. FANLAR (subject icons) ═══════════════════════ */}
      <section className="sec relative overflow-hidden bg-[#F8FAFF]">
        {/* Decorative BG Blobs */}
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
            <motion.p {...up(0.2)} className="sub mx-auto max-w-xl text-gray-400">
              Kelajak mutaxassislarini tayyorlovchi zamonaviy yo'nalishlar
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displaySubjects.map((sub, i) => {
              const Icon = sub.icon || ICON_MAP[sub.iconName] || BookOpen;
              const subFeatures = Array.isArray(sub.features)
                ? sub.features
                : (sub.features || '').split(',').map(f => f.trim()).filter(Boolean);
              return (
                <motion.div
                  {...up(i * 0.05)}
                  key={sub.id || sub.name || i}
                  className="group relative h-full"
                >
                  <div className="absolute inset-0 bg-blue-grad opacity-0 group-hover:opacity-100 rounded-[2rem] blur-xl transition-all duration-500 scale-90"></div>
                  <div className="relative h-full bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-blue/5 hover:-translate-y-2 transition-all duration-500 flex flex-col overflow-hidden">
                    <div 
                      className="relative h-44 w-full overflow-hidden flex-shrink-0 flex items-center justify-center bg-blue-grad/5 group/img cursor-pointer"
                      onClick={() => setSelected(sub)}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue/10 via-transparent to-coral/5 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500"></div>
                      <div className="relative w-20 h-20 rounded-[2rem] bg-white shadow-xl shadow-blue/10 flex items-center justify-center text-blue group-hover/img:scale-110 group-hover/img:rotate-6 transition-all duration-500 border border-white">
                        <Icon size={42} strokeWidth={1.5} />
                      </div>
                      
                      {/* Decorative elements */}
                      <div className="absolute top-6 right-6 w-12 h-12 bg-blue/5 rounded-full blur-xl group-hover/img:bg-blue/20 transition-colors"></div>
                      <div className="absolute bottom-6 left-6 w-8 h-8 bg-coral/5 rounded-full blur-lg group-hover/img:bg-coral/15 transition-colors"></div>
                      
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white to-transparent"></div>
                    </div>

                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      <h3 className="text-navy font-black text-xl mb-3 leading-tight group-hover:text-blue transition-colors">
                        {sub.name}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                        {sub.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ 5. SINFDAN TASHQARI + Smm-02 ════════════════════ */}
      <section className="sec bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Accordion */}
            <motion.div {...up(0)}>
              <span className="lbl">SINFDAN TASHQARI TADBIRLAR</span>
              <h2 className="h2 mb-8">
                Qo'shimcha<br />imkoniyatlar
              </h2>
              <div className="divide-y divide-gray-200">
                {displayExtras.map((item, i) => (
                  <div key={i} className="py-3.5 flex items-center justify-between group">
                    <span className="text-navy font-semibold text-[15px] group-hover:text-blue transition-colors">
                      {item}
                    </span>
                    <ChevronRight size={17}
                      className="text-gray-300 group-hover:text-blue group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div {...up(0.15)}>
              <img
                src="/assets/posts/smm-02.jpg"
                alt="Topex texnikum jamoasi"
                className="w-full rounded-3xl shadow-lg object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ 6. NEGA TOPEX ═══════════════════════════════════ */}
      <section className="sec" style={{background:'#E2E6F0'}}>
        <div className="wrap">
          <div className="text-center mb-12">
            <span className="lbl">NEGA BIZNI TANLAYSIZ</span>
            <h2 className="h2">Topex texnikumining afzalliklari</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayFeatures.map((feat, i) => {
              const { title, desc } = feat;
              const bgs  = ['bg-blue/8','bg-teal/10','bg-coral/8','bg-blue/8'];
              const cols = ['text-blue','text-teal-dark','text-coral-dark','text-blue'];
              return (
                <motion.div {...up(i * 0.1)} key={i}
                  className="card p-7 text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                  <div className={`w-14 h-14 ${bgs[i % 4]} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                    <img src={`/assets/icons/icon-0${(i % 4) + 1}.jpg`} alt={title}
                      className="w-9 h-9 rounded-xl object-cover" />
                  </div>
                  <h3 className={`font-bold text-base mb-2 ${cols[i % 4]}`}>{title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ 7. KURSLAR (Redux backend) ══════════════════════ */}
      {(cLoad || courses.length > 0) && (
        <section className="sec bg-white">
          <div className="wrap">
            <div className="flex items-end justify-between gap-4 mb-12">
              <div>
                <span className="lbl">KURSLARIMIZ</span>
                <h2 className="h2">Mashhur kurslar</h2>
              </div>
              <Link to="/courses" className="hidden md:flex items-center gap-1.5 text-blue font-semibold text-sm hover:gap-2.5 transition-all">
                Barchasi <ArrowRight size={15} />
              </Link>
            </div>
            {cLoad ? (
              <div className="flex justify-center py-16"><Spinner /></div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.slice(0,6).map(c => <CourseCard key={c._id} course={c} />)}
              </div>
            )}
          </div>
        </section>
      )}



      {/* ══ 9. REVIEWS ══════════════════════════════════════ */}
      <section className="sec" style={{background:'linear-gradient(135deg,#E8EBF5 0%,#DDE2F2 100%)'}}>
        <div className="wrap">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2">
              <span className="lbl">OTA-ONALAR FIKRLARI</span>
              <h2 className="h2 mb-4">Muvaffaqiyat<br />hikoyalari</h2>
              <p className="sub text-base">
                O'quvchilarimiz va ota-onalarning Topex haqidagi fikrlari
              </p>
            </div>
            <div className="lg:col-span-3 space-y-4">
              {reviews.map((item, i) => (
                <motion.div {...up(i*0.1)} key={item._id} className="card p-5 flex gap-4">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0 bg-navy">
                    {item.avatar
                      ? <img src={item.avatar.startsWith('/uploads') ? `${API_URL}${item.avatar}` : item.avatar} alt={item.name} className="w-full h-full object-cover" />
                      : <span className="w-full h-full flex items-center justify-center text-white font-black text-lg">{item.name[0]}</span>
                    }
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(item.rating || item.stars || 5)].map((_,j)=>(
                        <Star key={j} size={13} className="fill-coral text-coral" />
                      ))}
                    </div>
                    <p className="text-navy/75 text-sm leading-relaxed mb-2.5 italic">"{item.text}"</p>
                    <p className="text-navy font-bold text-sm">{item.name}</p>
                    <p className="text-gray-400 text-xs">{item.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 10. BLOG (Redux) ════════════════════════════════ */}
      {(aLoad || articles.length > 0) && (
        <section className="sec bg-white">
          <div className="wrap">
            <div className="flex items-end justify-between gap-4 mb-12">
              <div>
                <span className="lbl">BLOG</span>
                <h2 className="h2">Yangiliklar</h2>
              </div>
              <Link to="/blog" className="hidden md:flex items-center gap-1.5 text-blue font-semibold text-sm hover:gap-2.5 transition-all">
                Barchasi <ArrowRight size={15} />
              </Link>
            </div>
            {aLoad ? (
              <div className="flex justify-center py-12"><Spinner /></div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {articles.map(a => <ArticleCard key={a._id} article={a} />)}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ══ STIPENDIYA VA GRANTLAR ══════════════════════════ */}
      <section className="sec relative bg-[#F8FAFF] overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-coral/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>

        <div className="wrap relative z-10">
          <div className="text-center mb-16">
            <motion.span {...up(0)} className="lbl inline-block px-4 py-1.5 bg-blue/10 rounded-full mb-4">
              STIPENDIYA VA GRANTLAR
            </motion.span>
            <motion.h2 {...up(0.1)} className="text-4xl md:text-5xl font-black text-navy mb-5">
              Bilimingizni <span className="text-blue">daromadga</span> aylantiring!
            </motion.h2>
            <motion.p {...up(0.2)} className="sub text-lg max-w-2xl mx-auto text-gray-500">
              Topex Texnikumida oylik kontrakt to'lovi 2 500 000 so'm. Ammo siz quyidagi sertifikatlar bilan bepul o'qishingiz yoki stipendiya olishingiz mumkin:
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayScholarshipCards.map((card, i) => {
              const cc = SC_COLORS[card.colorType] || SC_COLORS.blue;
              const CardIcon = cc.Icon;
              const [amtNum, amtSuffix] = (card.amount || '').split(' ');
              return (
                <motion.div {...up(0.3 + i * 0.1)} key={i} className="group relative">
                  <div className={`absolute inset-0 ${cc.grad} opacity-0 group-hover:opacity-100 rounded-[2rem] blur-xl transition-all duration-500 scale-90`}></div>
                  <div className={`relative h-full p-8 bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl ${cc.shadow} hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center`}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cc.iconBg} shadow-lg ${cc.iconShadow} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform`}>
                      <CardIcon size={30} strokeWidth={2} />
                    </div>
                    <h3 className="text-navy font-extrabold text-xl mb-1">{card.title}</h3>
                    {card.subtitle && <p className="text-gray-400 text-sm font-medium mb-2">{card.subtitle}</p>}
                    <div className="mt-auto pt-4">
                      <p className={`text-3xl font-black ${cc.amtColor} mb-2`}>
                        {amtNum} {amtSuffix && <span className="text-xl font-bold">{amtSuffix}</span>} <span className="text-sm font-semibold text-gray-400">{card.amountUnit}</span>
                      </p>
                      <p className={`text-[11px] font-bold px-3 py-1.5 rounded-full inline-block tracking-wide uppercase ${cc.badgeCls}`}>{card.badge}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ FAQ ═════════════════════════════════════════════ */}
      <section className="sec relative bg-white overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[800px] bg-blue/5 rounded-full blur-[120px]"></div>
        
        <div className="wrap max-w-3xl relative z-10">
          <div className="text-center mb-12">
            <motion.span {...up(0)} className="lbl inline-block px-4 py-1.5 bg-blue/10 rounded-full mb-4">FAQ</motion.span>
            <motion.h2 {...up(0.1)} className="text-4xl md:text-5xl font-black text-navy">Tez-tez beriladigan <span className="text-blue">savollar</span></motion.h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <PremiumAcc key={faq._id || i} q={faq.question || faq.q} a={faq.answer || faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ 11. CONTACT FORM (RO'YXATDAN O'TISH) ═══════════ */}
      <section id="ariza" className="relative py-24 md:py-32 overflow-hidden bg-navy">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-coral/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4"></div>
        
        <div className="wrap relative z-10">
          <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
            {/* Left side: Info & Image */}
            <div className="lg:w-5/12 p-10 md:p-14 bg-gradient-to-br from-blue to-blue-dark text-white relative">
              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest mb-6">Qabul 2024</span>
                <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
                  Kelajagingizni <br/> <span className="text-white/70">biz bilan</span> <br/> boshlang!
                </h2>
                <p className="text-blue-faint/80 text-lg leading-relaxed mb-10">
                  Hoziroq ro'yxatdan o'ting va bizning texnikumda sifatli ta'lim olish imkoniyatini qo'lga kiriting.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <p className="font-semibold text-sm md:text-base">Bepul maslahat va konsultatsiya</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <p className="font-semibold text-sm md:text-base">O'quv reja va yo'nalishlar</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <p className="font-semibold text-sm md:text-base">Stipendiya imkoniyatlari</p>
                  </div>
                </div>
              </div>
              
              {/* Abstract decorative shape */}
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>
            </div>

            {/* Right side: Form */}
            <div className="lg:w-7/12 p-10 md:p-14 bg-white">
              <form onSubmit={submit} className="space-y-6">
                <div>
                  <h3 className="text-navy font-black text-2xl mb-2">Ariza qoldirish</h3>
                  <p className="text-gray-400 text-sm font-medium">Biz 24 soat ichida siz bilan bog'lanamiz</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-navy/40 uppercase tracking-widest ml-1">Ism Familiya</label>
                    <div className="relative group">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue transition-colors" size={18} />
                      <input 
                        type="text" 
                        placeholder="Masalan: Aziz Rahimov"
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-navy text-[15px] focus:outline-none focus:ring-4 focus:ring-blue/5 focus:border-blue transition-all"
                        value={form.name}
                        onChange={e=>setForm(p=>({...p,name:e.target.value}))}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-navy/40 uppercase tracking-widest ml-1">Telefon raqam</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue transition-colors" size={18} />
                      <input 
                        type="tel" 
                        placeholder="+998 __ ___-__-__"
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-navy text-[15px] focus:outline-none focus:ring-4 focus:ring-blue/5 focus:border-blue transition-all"
                        value={form.phone}
                        onChange={e=>setForm(p=>({...p,phone:e.target.value}))}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-navy/40 uppercase tracking-widest ml-1">Sinf darajasi</label>
                  <div className="flex gap-4">
                    {[['10','10-sinf'],['11','11-sinf']].map(([v,l])=>(
                      <button 
                        key={v} 
                        type="button"
                        onClick={()=>setForm(p=>({...p,grade:v}))}
                        className={`flex-1 py-4 rounded-2xl border-2 font-black text-sm transition-all flex items-center justify-center gap-3 ${
                          form.grade===v 
                          ? 'border-blue bg-blue text-white shadow-xl shadow-blue/20' 
                          : 'border-gray-100 bg-gray-50 text-navy hover:bg-white hover:border-blue/30'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full ${form.grade===v ? 'bg-white' : 'bg-gray-300'}`}></div>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full bg-navy hover:bg-blue text-white font-black py-5 rounded-2xl shadow-xl shadow-navy/20 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-3 text-lg mt-2">
                  Arizani yuborish <ArrowRight size={22} />
                </button>

                <p className="text-center text-[10px] text-gray-400 font-medium px-4 md:px-10">
                  Tugmani bosish orqali siz maxfiylik siyosati va shaxsiy ma'lumotlarni qayta ishlashga rozilik berasiz.
                </p>
              </form>
            </div>

          </div>
        </div>
      </section>
      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selected && (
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
                <img
                  src={selected.imgUrl ? (selected.imgUrl.startsWith('/assets') ? selected.imgUrl : `${API_URL}${selected.imgUrl}`) : (selected.img || '')}
                  alt={selected.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent md:hidden"></div>
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col bg-white text-left">
                {(() => { const SelIcon = selected.icon || ICON_MAP[selected.iconName] || BookOpen; return (
                  <div className="w-16 h-16 rounded-2xl bg-blue/10 flex items-center justify-center text-blue mb-6">
                    <SelIcon size={32} strokeWidth={2} />
                  </div>
                ); })()}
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
                      {(Array.isArray(selected.features)
                        ? selected.features
                        : (selected.features || '').split(',').map(f => f.trim()).filter(Boolean)
                      ).map((f, i) => (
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
        )}
      </AnimatePresence>

      {/* ── Video Lightbox ── */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setActiveVideo(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-[120]"
              onClick={() => setActiveVideo(null)}
            >
              <X size={24} />
            </button>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="max-w-5xl w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <video 
                src={activeVideo.url || activeVideo.src} 
                className="w-full h-full"
                controls 
                autoPlay 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HomePage;
