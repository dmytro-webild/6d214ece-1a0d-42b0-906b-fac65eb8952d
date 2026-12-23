import { useState, useEffect } from "react";
import { Menu, X, Globe, MessageSquare } from "lucide-react";
import { useLanguage } from "@/utils/language";

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t("Why Us", "Por Qué Nosotros"), href: "#why-us" },
    { label: t("Tours", "Tours"), href: "#tours" },
    { label: t("Courses", "Cursos"), href: "#courses" },
    { label: t("About", "Nosotros"), href: "#about" },
    { label: t("Reviews", "Opiniones"), href: "#reviews" },
    { label: t("Contact", "Contacto"), href: "#contact" },
  ];

  const whatsappUrl = "https://wa.me/50689848836?text=Hello%20Centro%20de%20Buceo%20Cuajiniquil,%20I%20would%20like%20to%20book%20a%20dive!";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#020a14]/98 backdrop-blur-xl border-b border-cyan-500/30 shadow-[0_4px_30px_rgba(0,0,0,0.85)] py-3"
          : "bg-gradient-to-b from-[#020a14] via-[#020a14]/90 via-70% to-transparent py-4"
      }`}
    >
      <div className="w-content-width mx-auto flex items-center justify-between px-4">
        {/* Black Version Logo Photo - Enlarged & High Contrast Background */}
        <a href="#hero" className="flex items-center gap-3 group relative">
          <div className="relative flex items-center justify-center p-1 md:p-1.5 rounded-2xl bg-slate-950/95 border-2 border-cyan-400/50 shadow-[0_0_20px_rgba(6,182,212,0.35)] backdrop-blur-md group-hover:border-cyan-300 group-hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all duration-300">
            <img
              src="https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211991-tweb71zh.jpg"
              alt="Centro de Buceo Cuajiniquil Logo"
              className="h-14 md:h-18 lg:h-20 w-auto rounded-xl object-contain bg-black shadow-md transition-transform group-hover:scale-[1.02]"
            />
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-slate-200 hover:text-cyan-400 transition-colors uppercase tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Clean Actions: EN/ES & Unified CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/50 text-xs font-bold text-cyan-300 hover:bg-cyan-900/60 transition-colors"
            aria-label="Toggle language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className={lang === "en" ? "text-cyan-200 font-black" : "opacity-50"}>EN</span>
            <span className="opacity-30">|</span>
            <span className={lang === "es" ? "text-cyan-200 font-black" : "opacity-50"}>ES</span>
          </button>

          <a
            href="#contact"
            className="primary-button inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            {t("Book a Dive", "Reservar Buceo")}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/50 text-2xs font-bold text-cyan-300"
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
        <div className="md:hidden bg-[#030a12]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold text-slate-100 hover:text-cyan-400 py-1 uppercase tracking-wider"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="primary-button flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white text-center"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              {t("Book a Dive via WhatsApp", "Reservar Buceo por WhatsApp")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
