import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CONTACT_INFO } from "@/data/siteData";
import { FadeUp } from "@/components/Reveal";

const navLinks = [
  { to: "/", key: "nav.home" },
  { to: "/a-propos", key: "nav.about" },
  { to: "/services", key: "nav.services" },
  { to: "/portfolio", key: "nav.portfolio" },
  { to: "/contact", key: "nav.contact" },
];

export default function Footer() {
  const { t } = useLanguage();
  const services = t("services.items");

  return (
    <footer data-testid="footer" className="relative">
      <section data-testid="cta-banner" className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-24 sm:py-32">
        <FadeUp className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d1b3d] via-[#111111] to-[#0A0A0A] p-10 sm:p-16 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-elkyria-blue/20 blur-[100px] pointer-events-none" />
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white leading-tight max-w-3xl">
            {t("ctaBanner.title")}
          </h2>
          <p className="mt-6 text-gray-400 text-base sm:text-lg font-light max-w-xl">{t("ctaBanner.sub")}</p>
          <Link
            to="/contact"
            data-testid="cta-banner-btn"
            className="mt-10 inline-flex items-center gap-2 bg-elkyria-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-elkyria-blueHover hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] transition-colors duration-300"
          >
            {t("ctaBanner.button")}
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </FadeUp>
      </section>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-elkyria-blue flex items-center justify-center text-white font-extrabold text-lg">E</span>
              <span className="font-bold tracking-[0.15em] text-sm text-white">
                ELKYRIA <span className="text-elkyria-blue">PROD</span>
              </span>
            </div>
            <p className="mt-5 text-gray-500 text-sm font-light leading-relaxed">{t("footer.desc")}</p>
            <div className="mt-6 flex items-center gap-3">
              <a data-testid="social-facebook" href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-elkyria-blue hover:bg-elkyria-blue/10 transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a data-testid="social-instagram" href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-elkyria-blue hover:bg-elkyria-blue/10 transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a data-testid="social-youtube" href={CONTACT_INFO.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-elkyria-blue hover:bg-elkyria-blue/10 transition-colors duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-white/40">{t("footer.nav")}</h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-gray-400 hover:text-elkyria-blue text-sm transition-colors duration-300">
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-white/40">{t("footer.services")}</h4>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.num}>
                  <Link to="/services" className="text-gray-400 hover:text-elkyria-blue text-sm transition-colors duration-300">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-white/40">{t("footer.contact")}</h4>
            <ul className="mt-5 space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-elkyria-blue shrink-0" />
                <span>{t("contact.addressValue")}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-elkyria-blue shrink-0" />
                <a href={CONTACT_INFO.phoneLink} className="hover:text-white transition-colors duration-300">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-elkyria-blue shrink-0" />
                <a href={CONTACT_INFO.emailLink} className="hover:text-white transition-colors duration-300">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 py-6 text-center text-xs text-gray-600">
          {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
