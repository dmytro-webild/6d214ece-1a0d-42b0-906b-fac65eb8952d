import { Anchor, Facebook, MessageSquare, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/utils/language";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030a12] border-t border-white/10 text-slate-300 pt-16 pb-12">
      <div className="w-content-width mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="bg-black text-white px-3.5 py-2 rounded-xl border border-white/20 shadow-xl inline-flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Anchor className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black tracking-wider text-white uppercase leading-tight">Centro de Buceo</span>
                <span className="text-[9px] font-bold tracking-widest text-cyan-400 uppercase leading-none">Cuajiniquil · Costa Rica</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t(
                "Family-run dive operator in Cuajiniquil, Guanacaste, Costa Rica. Operated by Mainor and family, providing crowd-free dive excursions to pristine North Pacific reefs.",
                "Centro de buceo familiar en Cuajiniquil, Guanacaste, Costa Rica. Operado por Mainor y familia, ofreciendo excursiones de buceo sin multitudes en arrecifes del Pacífico Norte."
              )}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400 hover:bg-cyan-500 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/50689848836"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("Explore", "Explorar")}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#why-us" className="hover:text-cyan-400 transition-colors">{t("Why Choose Us", "Por Qué Elegirnos")}</a></li>
              <li><a href="#tours" className="hover:text-cyan-400 transition-colors">{t("Dive Tours & Trips", "Tours y Salidas de Buceo")}</a></li>
              <li><a href="#courses" className="hover:text-cyan-400 transition-colors">{t("Diving Courses", "Cursos de Buceo")}</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">{t("Family & Conservation", "Familia y Conservación")}</a></li>
              <li><a href="#reviews" className="hover:text-cyan-400 transition-colors">{t("Guest Reviews", "Opiniones de Buzos")}</a></li>
            </ul>
          </div>

          {/* Dive Offerings */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("Marine Life", "Vida Marina")}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>🦈 {t("White-Tip Reef Sharks", "Tiburones de Arrecife")}</li>
              <li>🐢 {t("Pacific Sea Turtles", "Tortugas Marinas del Pacífico")}</li>
              <li>🐟 {t("Eagle & Sting Rays", "Rayas Águila y Mantas")}</li>
              <li>🐠 {t("Schools of Barracuda", "Cardúmenes de Barracudas")}</li>
              <li>🪸 {t("Unexploited Coral Reefs", "Arrecifes Vírgenes")}</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("Contact Us", "Contacto")}
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>Cuajiniquil, Santa Elena, Guanacaste, Costa Rica</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <a href="tel:+50689848836" className="hover:text-cyan-400 transition-colors font-semibold text-white">
                  +506 8984 8836
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <a href="mailto:minorlara@hotmail.com" className="hover:text-cyan-400 transition-colors font-semibold text-white">
                  minorlara@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {year} Centro de Buceo Cuajiniquil. {t("All rights reserved.", "Todos los derechos reservados.")}</p>
          <p className="text-2xs text-slate-400">
            {t("Operated by Mainor & Family · Guanacaste, Costa Rica", "Operado por Mainor y Familia · Guanacaste, Costa Rica")}
          </p>
        </div>
      </div>
    </footer>
  );
}
