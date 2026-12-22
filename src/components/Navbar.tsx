import { useState, useEffect } from "react";
import { Anchor, Menu, X, Globe, MessageSquare } from "lucide-react";
import { useLanguage } from "@/utils/language";

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t("Why Us", "Por Qué Nosotros"), href: "#why-us" },
    { label: t("Tours", "Tours de Buceo"), href: "#tours" },
    { label: t("Courses", "Cursos"), href: "#courses" },
    { label: t("About", "Nosotros"), href: "#about" },
    { label: t("Reviews", "Opiniones"), href: "#reviews" },
    { label: t("Contact", "Contacto"), href: "#contact" },
  ];

  const whatsappUrl = "https://wa.me/50688888888?text=Hello%20Centro%20de%20Buceo%20Cuajiniquil,%20I%20would%20like%20to%20book%20a%20dive!";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#071524]/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
          : "bg-gradient-to-b from-[#071524]/90 to-transparent py-5"
      }`}
    >
      <div className="w-content-width mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 text-white font-bold tracking-tight text-lg md:text-xl group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <Anchor className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="leading-tight text-white font-extrabold">Centro de Buceo</span>
            <span className="text-2xs uppercase tracking-widest text-cyan-400 font-semibold">Cuajiniquil · Costa Rica</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: EN/ES & CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-xs font-semibold text-cyan-300 hover:bg-cyan-900/60 transition-colors"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className={lang === "en" ? "text-cyan-200 font-bold" : "opacity-60"}>EN</span>
            <span className="opacity-40">|</span>
            <span className={lang === "es" ? "text-cyan-200 font-bold" : "opacity-60"}>ES</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white shadow-md transition-transform hover:scale-105"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            {t("Book via WhatsApp", "Reservar WhatsApp")}
          </a>

          <a
            href="#contact"
            className="secondary-button inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-slate-100 transition-transform hover:scale-105"
          >
            {t("Book a Dive", "Reservar Buceo")}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-2xs font-semibold text-cyan-300"
          >
            <Globe className="w-3 h-3" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white hover:text-cyan-400"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#071524]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-semibold text-slate-100 hover:text-cyan-400 py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="primary-button flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white text-center"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              {t("Book via WhatsApp", "Reservar por WhatsApp")}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="secondary-button py-3 rounded-xl text-sm font-bold text-slate-100 text-center"
            >
              {t("Book a Dive", "Reservar Buceo")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
