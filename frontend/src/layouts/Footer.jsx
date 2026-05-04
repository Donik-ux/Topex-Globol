import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Play, Camera, Share2, Send } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const socials = [
    { Icon: Play,   href: 'https://youtube.com',               label: 'YouTube' },
    { Icon: Camera, href: 'https://instagram.com/topex_school', label: 'Instagram' },
    { Icon: Share2, href: 'https://facebook.com',              label: 'Facebook' },
    { Icon: Send,   href: 'https://t.me/topex_school',         label: 'Telegram' },
  ];

  return (
    <footer className="bg-navy text-white/80">

      {/* Main grid */}
      <div className="wrap py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5 group">
              <img
                src="/assets/logos/topex-logo.png"
                alt="Topex Texnikumi"
                className="h-10 object-contain opacity-90 group-hover:opacity-100 transition-opacity brightness-0 invert"
              />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Toshkent, Chilonzor tumanidagi zamonaviy xususiy texnikum.
              10-11 sinflar. Sifatli ta'lim, tajribali o'qituvchilar.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 bg-white/8 hover:bg-coral rounded-xl flex items-center
                             justify-center text-white/55 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-widest">
              Sahifalar
            </h4>
            <ul className="space-y-3">
              {[
                { to: '/',        label: 'Bosh sahifa' },
                { to: '/courses', label: 'Kurslar' },
                { to: '/blog',    label: 'Blog' },
                { to: '/login',   label: 'Kirish' },
                { to: '/register',label: "Ro'yxatdan o'tish" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-white/50 hover:text-coral text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-coral/0 group-hover:bg-coral transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Work hours */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-widest">
              Ish vaqti
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex justify-between">
                <span className="text-coral font-semibold">Du–Ju</span>
                <span>08:00 – 18:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-coral font-semibold">Shanba</span>
                <span>09:00 – 13:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/30">Yakshanba</span>
                <span className="text-white/30">Dam olish</span>
              </li>
            </ul>
            <div className="mt-7 pt-6 border-t border-white/10">
              <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-widest">
                Huquqiy
              </h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/50 hover:text-coral text-sm transition-colors">Maxfiylik siyosati</a></li>
                <li><a href="#" className="text-white/50 hover:text-coral text-sm transition-colors">Foydalanish shartlari</a></li>
              </ul>
            </div>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs uppercase tracking-widest">
              Kontaktlar
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+998909898447"
                  className="flex items-start gap-3 text-white/55 hover:text-coral transition-colors group">
                  <div className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-coral transition-colors">
                    <Phone size={14} className="group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">+998 90 989 84 47</p>
                    <p className="text-white/40 text-xs">Asosiy aloqa</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@topex.uz"
                  className="flex items-start gap-3 text-white/55 hover:text-coral transition-colors group">
                  <div className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-coral transition-colors">
                    <Mail size={14} className="group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">info@topex.uz</p>
                    <p className="text-white/40 text-xs">Email</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/55">
                  <div className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Manzil</p>
                    <p className="text-white/40 text-xs leading-relaxed">
                      Toshkent, Chilonzor tumani,<br />Cho'pon ota ko'chasi 39-uy
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-sm">
            © {year} Topex Texnikumi. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-white/20 text-xs">
            topex.uz
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
