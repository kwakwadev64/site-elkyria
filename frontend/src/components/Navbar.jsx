import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const links = [
  { to: "/", key: "nav.home", testid: "home" },
  { to: "/a-propos", key: "nav.about", testid: "about" },
  { to: "/services", key: "nav.services", testid: "services" },
  { to: "/portfolio", key: "nav.portfolio", testid: "portfolio" },
  { to: "/contact", key: "nav.contact", testid: "contact" },
];

const Logo = () => (
  <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 shrink-0">
    <span className="w-10 h-10 rounded-full bg-elkyria-blue flex items-center justify-center text-white font-extrabold text-lg shadow-[0_0_20px_rgba(0,102,255,0.4)]">
      E
    </span>
    <span className="font-bold tracking-[0.15em] text-sm text-white hidden sm:block">
      ELKYRIA <span className="text-elkyria-blue">PROD</span>
    </span>
  </Link>
);

const LangToggle = ({ className = "" }) => {
  const { lang, setLang } = useLanguage();
  return (
    <div data-testid="lang-toggle" className={`flex items-center rounded-full border border-white/10 p-1 ${className}`}>
      {["fr", "en"].map((l) => (
        <button
          key={l}
          data-testid={`lang-toggle-${l}`}
          onClick={() => setLang(l)}
          className={`px-3 py-1 rounded-full text-xs font-semibold uppercase transition-colors duration-300 ${
            lang === l ? "bg-elkyria-blue text-white" : "text-white/50 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
};

export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        data-testid="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4"
      >
        <nav className="max-w-6xl mx-auto backdrop-blur-xl bg-[#0A0A0A]/80 border border-white/10 rounded-full px-3 sm:px-5 py-2.5 flex items-center justify-between gap-4">
          <Logo />
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`nav-link-${l.testid}`}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-white bg-white/10" : "text-white/60 hover:text-white"
                  }`
                }
              >
                {t(l.key)}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <LangToggle className="hidden md:flex" />
            <Link
              to="/contact"
              data-testid="nav-quote-btn"
              className="hidden md:inline-flex items-center gap-2 bg-elkyria-blue text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-elkyria-blueHover hover:shadow-[0_0_25px_rgba(0,102,255,0.5)] transition-colors duration-300"
            >
              {t("nav.quote")}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              data-testid="mobile-menu-btn"
              aria-label="Menu"
              onClick={() => setOpen(!open)}
              className="lg:hidden w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-elkyria-blue transition-colors duration-300"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="h-full flex flex-col justify-center px-8 gap-2">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={l.to}
                    data-testid={`mobile-nav-link-${l.testid}`}
                    className={({ isActive }) =>
                      `block py-3 text-3xl font-bold tracking-tight transition-colors duration-300 ${
                        isActive ? "text-elkyria-blue" : "text-white/80 hover:text-white"
                      }`
                    }
                  >
                    {t(l.key)}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8 flex flex-col gap-4"
              >
                <Link
                  to="/contact"
                  data-testid="mobile-quote-btn"
                  className="inline-flex items-center justify-center gap-2 bg-elkyria-blue text-white px-8 py-4 rounded-full font-semibold"
                >
                  {t("nav.quote")}
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
                <LangToggle />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
