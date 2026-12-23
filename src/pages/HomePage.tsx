import { useLanguage } from "@/utils/language";
import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import FluidPanel from "@/components/kit/FluidPanel";
import SpinningPhotoRing from "@/components/animation/SpinningPhotoRing";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import { useSiteForm } from "@/components/kit/submitForm";
import Reveal from "@/components/kit/Reveal";
import {
  ShieldCheck,
  Compass,
  Users,
  Award,
  Star,
  CheckCircle,
  Send,
  MessageSquare,
  Sparkles,
  AlertCircle,
  RefreshCw,
  Anchor,
  Clock,
  Waves,
  HeartHandshake,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

const UPLOADED_IMAGES = {
  coastalReef: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797972128865-szu2az90.jpg",
  mainorBarracuda: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797972128867-fghd83b8.jpg",
  logoBlack: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211991-tweb71zh.jpg",
  shark: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211991-b0gn4t85.jpg",
  manta: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211990-dxb3ypa0.jpg",
  whale: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211988-8hv705v1.jpg",
  diver: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211992-td6j64e3.jpg",
};

export default function HomePage() {
  const { t } = useLanguage();
  const form = useSiteForm();

  const whatsappUrl = "https://wa.me/50689848836?text=Hello%20Centro%20de%20Buceo%20Cuajiniquil,%20I%20would%20like%20to%20book%20a%20dive!";

  const reviews = [
    {
      name: "Graeme Sams",
      role: t("Verified Diver", "Buzo Verificado"),
      quote: t(
        "Great dive operator. these guys made some diving happen on very short notice and the experience was awesome. the local sites are great and they are the only ones in this area so there won't be any other divers around. Tons of life in the area with sharks, rays, turtles, barracuda, seen on most dives. Highly recommend!",
        "Excelente operador de buceo. Hicieron posible la salida con muy poco tiempo de anticipación y la experiencia fue increíble. Los sitios locales son fantásticos y son los únicos en la zona, por lo que no hay otros buzos alrededor. Gran abundancia de vida marina con tiburones, rayas, tortugas y barracudas. ¡Muy recomendado!"
      ),
      rating: 5,
    },
    {
      name: "Alejandra Vargas",
      role: t("Local Explorer", "Exploradora Local"),
      quote: t(
        "Minor and his family run a great quality business, clean, professional and concerned you have a great diving experience by taking you to these amazing un exploited reefs, If you are in the North Pacific this is a must do.",
        "Minor y su familia dirigen un negocio de gran calidad, limpio, profesional y preocupado por brindarte una excelente experiencia de buceo llevándote a estos increíbles arrecifes vírgenes. Si estás en el Pacífico Norte, esto es imprescindible."
      ),
      rating: 5,
    },
    {
      name: "Chris Weber",
      role: t("Certified Diver", "Buzo Certificado"),
      quote: t(
        "Steven is an awesome, friendly, knowledgeable underwater guide. Would recommend to anyone. Muchas gracias!",
        "Steven es un guía submarino increíble, amigable y muy experimentado. Se lo recomendaría a cualquiera. ¡Muchas gracias!"
      ),
      rating: 5,
    },
    {
      name: "Sebastián Mena",
      role: t("Ocean Enthusiast", "Entusiasta del Mar"),
      quote: t(
        "¿Cómo le pongo 6 estrellas a esta gente? Uno de los centros de buceo más comprometidos con la conservación marina del Pacífico Norte de Costa Rica.",
        "¿Cómo le pongo 6 estrellas a esta gente? Uno de los centros de buceo más comprometidos con la conservación marina del Pacífico Norte de Costa Rica."
      ),
      rating: 5,
    },
    {
      name: "Fabian Montealegre",
      role: t("Scuba Diver", "Buzo Deportivo"),
      quote: t(
        "Buen servicio y comunicación. Empresa familiar de la zona de Cuajiniquil. Conocen bien los puntos de observación. Muy buen equipo, en muy buenas condiciones e higiénicos. Recomendados a conocer las bellezas submarinas con Mainor y su familia.",
        "Buen servicio y comunicación. Empresa familiar de la zona de Cuajiniquil. Conocen bien los puntos de observación. Muy buen equipo, en muy buenas condiciones e higiénicos. Recomendados a conocer las bellezas submarinas con Mainor y su familia."
      ),
      rating: 5,
    },
  ];

  const carouselItems = [
    {
      image: UPLOADED_IMAGES.mainorBarracuda,
      title: t("2-Tank Local Reef Dives", "Salida de Buceo de 2 Tanques"),
      subtitle: t("Uncrowded reefs, sharks, turtles & rays", "Arrecifes vírgenes, tiburones, tortugas y rayas"),
    },
    {
      image: UPLOADED_IMAGES.shark,
      title: t("White-Tip Shark Sanctuary", "Santuario de Tiburones de Arrecife"),
      subtitle: t("Exclusive shark observation points in Cuajiniquil", "Puntos exclusivos de observación de tiburones en Cuajiniquil"),
    },
    {
      image: UPLOADED_IMAGES.diver,
      title: t("Discover Scuba Diving", "Bautizo de Buceo (Discover Scuba)"),
      subtitle: t("No prior certification needed · Family friendly instruction", "Sin experiencia previa · Instrucción personalizada"),
    },
    {
      image: UPLOADED_IMAGES.coastalReef,
      title: t("Ocean Snorkeling Tour", "Tour de Snorkel en Alta Mar"),
      subtitle: t("Half-day coastal boat trip with full gear included", "Excursión en bote por la costa con equipo incluido"),
    },
    {
      image: UPLOADED_IMAGES.manta,
      title: t("Giant Manta & Wildlife Charters", "Mantas Gigantes y Vida Marina"),
      subtitle: t("Tailored dive itineraries for small groups & photography", "Itinerarios a medida para grupos pequeños y fotografía"),
    },
  ];

  return (
    <div className="relative bg-background text-foreground overflow-x-hidden">
      {/* 1. HERO SECTION WITH PHOTO TUNNEL & FLUID GRADIENT BACKDROP */}
      <div id="hero" data-section="hero" className="relative">
        <ScreenWellHero
          screens={[
            UPLOADED_IMAGES.coastalReef,
            UPLOADED_IMAGES.mainorBarracuda,
            UPLOADED_IMAGES.shark,
            UPLOADED_IMAGES.manta,
            UPLOADED_IMAGES.whale,
            UPLOADED_IMAGES.diver,
          ]}
          title={
            <span>
              <span className="font-accent italic font-normal text-cyan-300 drop-shadow-[0_0_25px_rgba(0,212,231,0.6)]">
                {t("Uncrowded Diving", "Buceo Sin Multitudes")}
              </span>{" "}
              {t("in the heart of", "en el corazón de")}{" "}
              <span className="font-accent italic font-normal text-cyan-300 drop-shadow-[0_0_25px_rgba(0,212,231,0.6)]">
                {t("Costa Rica", "Costa Rica")}
              </span>.
            </span>
          }
          ariaLabel={t(
            "Uncrowded Diving in the heart of Costa Rica.",
            "Buceo Sin Multitudes en el Corazón de Costa Rica."
          )}
          primaryButton={{
            text: t("Book a Dive", "Reservar Buceo"),
            href: "#contact",
          }}
          secondaryButton={{
            text: t("Explore Dives", "Explorar Salidas"),
            href: "#tours",
          }}
          length={1.3}
        />

        {/* FLUID GRADIENT MOVES BEHIND HIGH-CONTRAST HERO HIGHLIGHTS BANNER */}
        <div className="relative -mt-32 md:-mt-44 z-20 w-content-width mx-auto px-4 pb-12">
          <Reveal variant="up" delay={0.1}>
            <FluidPanel
              seed={4}
              speed={0.8}
              lift={0.2}
              followPointer={true}
              className="rounded-3xl border-2 border-cyan-400/60 bg-[#030e1a] p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-left">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#081b2e]/90 border border-cyan-500/30 shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center text-cyan-300 flex-shrink-0 shadow-md">
                    <Anchor className="w-6 h-6 text-cyan-300" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                      {t("Only Local Operator", "Único Operador Local")}
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-100 font-medium mt-0.5 leading-snug">
                      {t("Zero crowd dive sites in Cuajiniquil", "Sitios sin otras embarcaciones")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#081b2e]/90 border border-cyan-500/30 shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center text-cyan-300 flex-shrink-0 shadow-md">
                    <Users className="w-6 h-6 text-cyan-300" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                      {t("Family-Run Experts", "Empresa Familiar")}
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-100 font-medium mt-0.5 leading-snug">
                      {t("Mainor, family & guide Steven", "Mainor, familia y guía Steven")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#081b2e]/90 border border-cyan-500/30 shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center text-cyan-300 flex-shrink-0 shadow-md">
                    <ShieldCheck className="w-6 h-6 text-cyan-300" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                      {t("Sanitized Top Gear", "Equipo Higiénico")}
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-100 font-medium mt-0.5 leading-snug">
                      {t("Impeccably maintained & disinfected", "Inspeccionado y desinfectado")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#081b2e]/90 border border-cyan-500/30 shadow-md">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center text-cyan-200 flex-shrink-0 shadow-md">
                    <Sparkles className="w-6 h-6 text-cyan-300" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                      {t("Short-Notice Diving", "Atención Rápida")}
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-100 font-medium mt-0.5 leading-snug">
                      {t("Flexible booking & warm hospitality", "Reservas a corto plazo")}
                    </p>
                  </div>
                </div>
              </div>
            </FluidPanel>
          </Reveal>
        </div>
      </div>

      {/* 2. WHY CHOOSE US & SPINNING PHOTO RING SECTION */}
      <section id="why-us" data-section="why-us" className="py-24 relative bg-[#071524]">
        <div className="w-content-width mx-auto px-4">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
              <Waves className="w-4 h-4" />
              <span>{t("Unexploited North Pacific Reefs", "Arrecifes Vírgenes del Pacífico Norte")}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {t("Why Dive With ", "¿Por Qué Bucear Con ")}
              <span className="font-accent italic font-normal text-cyan-300">
                {t("Centro de Buceo Cuajiniquil?", "Centro de Buceo Cuajiniquil?")}
              </span>
            </h2>
            <p className="text-slate-300 text-base md:text-lg mt-4 leading-relaxed">
              {t(
                "Experience authentic, personal, and crowd-free diving in Guanacaste. Guided by local experts who treat every diver like family and protect our marine sanctuaries.",
                "Vive una experiencia de buceo auténtica, personalizada y sin multitudes en Guanacaste. Guiado por expertos locales comprometidos con la conservación de nuestra fauna marina."
              )}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Reveal variant="up" delay={0.1} className="bg-card/80 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                <Anchor className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {t("100% Crowd-Free Reefs", "Arrecifes Sin Multitudes")}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t(
                  "We are the only dive operator in immediate Cuajiniquil. You won't share reef sites with other boats or swarms of divers.",
                  "Somos el único centro de buceo en la zona de Cuajiniquil. No compartirás el sitio con otras lanchas ni grupos masivos."
                )}
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.2} className="bg-card/80 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {t("Family-Run Passion", "Pasión Familiar")}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t(
                  "Operated by Mainor and his family, with expert guide Steven. Warm Costa Rican hospitality and attentive personalized safety.",
                  "Operado por Mainor y su familia, junto al guía Steven. Hospitalidad tica pura y máxima seguridad personalizada."
                )}
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.3} className="bg-card/80 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {t("Marine Conservation Ethos", "Compromiso de Conservación")}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t(
                  "Deeply committed to marine fauna conservation. Explore protected habitats of white-tip sharks, eagle rays, and sea turtles.",
                  "Profundamente comprometidos con la conservación de la fauna marina. Protegemos el hábitat de tiburones, rayas y tortugas."
                )}
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.4} className="bg-card/80 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {t("Hygienic & Clean Gear", "Equipo Impecable e Higiénico")}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t(
                  "Regularly sanitized, high-quality diving equipment tailored to your exact fit for complete peace of mind.",
                  "Equipo de buceo de alta calidad, desinfectado meticulosamente y ajustado a tu medida para tu tranquilidad."
                )}
              </p>
            </Reveal>
          </div>

          {/* TURNING PHOTO RING COMPONENT */}
          <Reveal variant="fade" className="mt-8">
            <div className="text-center mb-4">
              <p className="text-xs uppercase tracking-widest text-cyan-400 font-bold">
                {t("Interactive Gallery · Spin to Explore", "Galería Interactiva · Gira para Explorar")}
              </p>
            </div>
            <SpinningPhotoRing
              items={[
                { imageSrc: UPLOADED_IMAGES.coastalReef },
                { imageSrc: UPLOADED_IMAGES.mainorBarracuda },
                { imageSrc: UPLOADED_IMAGES.shark },
                { imageSrc: UPLOADED_IMAGES.manta },
                { imageSrc: UPLOADED_IMAGES.whale },
                { imageSrc: UPLOADED_IMAGES.diver },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* 3. DIVE TOURS & LIQUID GLASS CAROUSEL SECTION */}
      <section id="tours" data-section="tours" className="py-24 bg-[#05111e] relative border-t border-white/10">
        <div className="w-content-width mx-auto px-4">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
              <Compass className="w-4 h-4" />
              <span>{t("Dive Packages & Excursions", "Tours y Excursiones de Buceo")}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              {t("Explore Our ", "Explora Nuestras ")}
              <span className="font-accent italic font-normal text-cyan-300">
                {t("Diving Experiences", "Experiencias de Buceo")}
              </span>
            </h2>
            <p className="text-slate-300 text-base mt-4 leading-relaxed">
              {t(
                "Whether you're a certified diver seeking white-tip sharks or a beginner eager to take your first breaths underwater, we have the ideal excursion.",
                "Tanto si eres un buzo certificado en busca de tiburones como si deseas hacer tu primer bautizo de buceo, tenemos la excursión ideal para ti."
              )}
            </p>
          </Reveal>

          {/* LIQUID GLASS CAROUSEL COMPONENT */}
          <div className="mb-16">
            <LiquidGlassCarousel items={carouselItems} lensColor="#00d4e7" />
          </div>

          {/* DIVE TOUR CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal variant="up" delay={0.1} className="bg-card border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-cyan-400/50 transition-all">
              <div className="relative h-48 overflow-hidden">
                <img src={UPLOADED_IMAGES.shark} alt="2-Tank Dive" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{t("2-Tank Local Fun Dive", "Buceo de 2 Tanques Local")}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {t(
                      "2 dives at uncrowded sites in Cuajiniquil. Includes guide (Mainor or Steven), tanks, weights, sanitized gear, fruits & refreshments.",
                      "2 inmersiones en sitios vírgenes de Cuajiniquil. Incluye guía (Mainor o Steven), tanques, plomos, equipo higiénico y frutas."
                    )}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-2xs text-cyan-300">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Certified divers", "Buzos certificados")}</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Sharks, rays & turtles", "Tiburones, rayas y tortugas")}</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Small groups guaranteed", "Grupos reducidos garantizados")}</li>
                  </ul>
                </div>
                <a href="#contact" className="primary-button w-full text-center py-2.5 rounded-xl text-xs font-bold text-white block">
                  {t("Book 2-Tank Dive", "Reservar 2 Tanques")}
                </a>
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.2} className="bg-card border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-cyan-400/50 transition-all">
              <div className="relative h-48 overflow-hidden">
                <img src={UPLOADED_IMAGES.diver} alt="Discover Scuba" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{t("Discover Scuba Diving", "Bautizo de Buceo")}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {t(
                      "No experience required! Learn basic safety in shallow water with patient family instruction, then dive to 12 meters with your guide.",
                      "¡Sin experiencia previa! Aprende los conceptos básicos en aguas poco profundas y realiza tu primera inmersión en el mar a 12m."
                    )}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-2xs text-cyan-300">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Beginners welcome (10+ yrs)", "Principiantes bienvenidos (+10 años)")}</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Full equipment included", "Equipo completo incluido")}</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("1-on-1 instructor focus", "Atención personalizada")}</li>
                  </ul>
                </div>
                <a href="#contact" className="primary-button w-full text-center py-2.5 rounded-xl text-xs font-bold text-white block">
                  {t("Book Discover Scuba", "Reservar Bautizo")}
                </a>
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.3} className="bg-card border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-cyan-400/50 transition-all">
              <div className="relative h-48 overflow-hidden">
                <img src={UPLOADED_IMAGES.coastalReef} alt="Coastal Snorkeling Tour" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{t("Coastal Snorkeling Tour", "Tour de Snorkel Costero")}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {t(
                      "Boat trip along the scenic Santa Elena coast of Cuajiniquil. Explore rich shallow reefs teeming with tropical fish and turtles.",
                      "Paseo en bote por la costa de Santa Elena en Cuajiniquil. Explora arrecifes someros llenos de peces tropicales y tortugas."
                    )}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-2xs text-cyan-300">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Great for non-divers & families", "Ideal para familias y no buzos")}</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Mask, snorkel, fins & vest", "Máscara, snorkel, aletas y chaleco")}</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> {t("Fresh fruit & cold drinks", "Fruta fresca y bebidas frías")}</li>
                  </ul>
                </div>
                <a href="#contact" className="primary-button w-full text-center py-2.5 rounded-xl text-xs font-bold text-white block">
                  {t("Book Snorkeling", "Reservar Snorkel")}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. COURSES & CERTIFICATIONS SECTION */}
      <section id="courses" data-section="courses" className="py-24 bg-[#071524]">
        <div className="w-content-width mx-auto px-4">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
              <Award className="w-4 h-4" />
              <span>{t("Certification Courses", "Cursos y Certificaciones")}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              {t("Become a ", "Conviértete en ")}
              <span className="font-accent italic font-normal text-cyan-300">
                {t("Certified Scuba Diver", "Buzo Certificado")}
              </span>
            </h2>
            <p className="text-slate-300 text-base mt-4 leading-relaxed">
              {t(
                "Learn in pristine waters with patient, hands-on instruction from Mainor & Steven. No hidden boat or gear rental fees.",
                "Aprende en aguas cristalinas con la instrucción dedicada de Mainor y Steven. Sin cargos ocultos de bote ni equipo."
              )}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal variant="up" delay={0.1} className="bg-card/70 border border-white/10 rounded-2xl p-8 hover:border-cyan-400/40 transition-colors">
              <div className="text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-2">
                {t("Level 1", "Nivel 1")}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Open Water Diver</h3>
              <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                {t(
                  "Your gateway to diving worldwide up to 18 meters. Covers theory, pool skills, and 4 ocean dives in Cuajiniquil.",
                  "Tu pasaporte para bucear en todo el mundo hasta 18 metros. Incluye teoría, prácticas y 4 inmersiones de mar."
                )}
              </p>
              <ul className="space-y-2.5 text-xs text-slate-200 mb-8">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Duration: 3 - 4 Days", "Duración: 3 - 4 Días")}</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Full gear & boat fees included", "Equipo completo y bote incluido")}</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Lifetime international certification", "Certificación internacional de por vida")}</li>
              </ul>
              <a href="#contact" className="secondary-button w-full text-center py-2.5 rounded-xl text-xs font-bold text-white block">
                {t("Inquire Course", "Consultar Curso")}
              </a>
            </Reveal>

            <Reveal variant="up" delay={0.2} className="bg-card/70 border border-cyan-500/40 rounded-2xl p-8 relative shadow-xl">
              <div className="absolute -top-3 right-6 bg-cyan-500 text-white text-2xs font-extrabold uppercase px-3 py-1 rounded-full tracking-wider">
                {t("Popular", "Más Popular")}
              </div>
              <div className="text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-2">
                {t("Level 2", "Nivel 2")}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Advanced Open Water</h3>
              <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                {t(
                  "Expand your confidence with 5 specialty adventure dives, including deep diving to 30m and underwater navigation.",
                  "Amplía tu confianza con 5 inmersiones de especialidad, incluyendo buceo profundo a 30m y navegación."
                )}
              </p>
              <ul className="space-y-2.5 text-xs text-slate-200 mb-8">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Duration: 2 - 3 Days", "Duración: 2 - 3 Días")}</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Deep dive & Navigation included", "Inmersión profunda y navegación")}</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Access deeper shark habitats", "Acceso a hábitats profundos de tiburón")}</li>
              </ul>
              <a href="#contact" className="primary-button w-full text-center py-2.5 rounded-xl text-xs font-bold text-white block">
                {t("Inquire Course", "Consultar Curso")}
              </a>
            </Reveal>

            <Reveal variant="up" delay={0.3} className="bg-card/70 border border-white/10 rounded-2xl p-8 hover:border-cyan-400/40 transition-colors">
              <div className="text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-2">
                {t("Specialties", "Especialidades")}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Rescue & Specialty Dives</h3>
              <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                {t(
                  "Master problem prevention and emergency management, or specialize in Shark Conservation and Night Diving.",
                  "Domina la prevención de problemas y gestión de emergencias, o especialízate en Observación de Tiburones y Buceo Nocturno."
                )}
              </p>
              <ul className="space-y-2.5 text-xs text-slate-200 mb-8">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Rescue Diver & EFR", "Rescue Diver y Primeros Auxilios")}</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Shark & Ray Specialty Dives", "Especialidad en Tiburones y Rayas")}</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" /> {t("Night Scuba Excursions", "Buceo Nocturno")}</li>
              </ul>
              <a href="#contact" className="secondary-button w-full text-center py-2.5 rounded-xl text-xs font-bold text-white block">
                {t("Inquire Course", "Consultar Curso")}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. ABOUT MAINOR, FAMILY & CONSERVATION SECTION */}
      <section id="about" data-section="about" className="py-24 bg-[#030c17] relative border-t border-white/10">
        <div className="w-content-width mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal variant="up" className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src={UPLOADED_IMAGES.mainorBarracuda}
                  alt="Mainor diving underwater with giant school of fish in Cuajiniquil"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030c17] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-card/80 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                      <Anchor className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Mainor & Steven</h4>
                      <p className="text-2xs text-cyan-300">
                        {t("Family Founders & Dive Guides", "Fundadores Familiares y Guías de Buceo")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.2} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <HeartHandshake className="w-4 h-4" />
                <span>{t("Family Heritage & Conservation", "Herencia Familiar y Conservación")}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {t("Meet ", "Conoce a ")}
                <span className="font-accent italic font-normal text-cyan-300">
                  {t("Mainor & His Family", "Mainor y su Familia")}
                </span>
                {t(" in Cuajiniquil", " en Cuajiniquil")}
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {t(
                  "For years, Mainor and his family have welcomed divers from around the world to the quiet coastal community of Cuajiniquil, Guanacaste. Driven by a deep passion for the ocean, they operate with a single commitment: to share Costa Rica's unexploited reefs with warm family hospitality.",
                  "Durante años, Mainor y su familia han dado la bienvenida a buzos de todo el mundo a la tranquila comunidad costera de Cuajiniquil, Guanacaste. Con una gran pasión por el mar, su compromiso es compartir los arrecifes vírgenes de Costa Rica con una auténtica hospitalidad familiar."
                )}
              </p>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {t(
                  "Guided underwater by Steven and the family team, you will discover white-tip reef sharks resting in rock formations, schools of barracudas, eagle rays, and sea turtles — all in an ecosystem free of crowds and mass tourism.",
                  "Guiados bajo el agua por Steven y el equipo familiar, descubrirás tiburones de arrecife descansando en cuevas, cardúmenes de barracudas, rayas águila y tortugas marinas, todo en un ecosistema preservado y sin turismo masivo."
                )}
              </p>
              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="border-l-2 border-cyan-400 pl-4">
                  <div className="text-2xl font-extrabold text-white">100%</div>
                  <div className="text-xs text-slate-300">
                    {t("Uncrowded Local Reefs", "Arrecifes Locales Vírgenes")}
                  </div>
                </div>
                <div className="border-l-2 border-cyan-400 pl-4">
                  <div className="text-2xl font-extrabold text-white">5 ★★★★★</div>
                  <div className="text-xs text-slate-300">
                    {t("Guest Review Rating", "Calificación Promedio")}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED GUEST REVIEWS SECTION */}
      <section id="reviews" data-section="reviews" className="py-24 bg-[#071524]">
        <div className="w-content-width mx-auto px-4">
          <Reveal variant="up" className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
              <Star className="w-4 h-4 fill-cyan-400 text-cyan-400" />
              <span>{t("Verified Facebook Reviews", "Opiniones Verificadas de Facebook")}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              {t("What ", "Lo Que ")}
              <span className="font-accent italic font-normal text-cyan-300">
                {t("Divers Say", "Dicen Nuestros Buzos")}
              </span>
              {t(" About Us", " Sobre Nosotros")}
            </h2>
            <p className="text-slate-300 text-base mt-4 leading-relaxed">
              {t(
                "Read real experiences from travelers and local divers who have explored Cuajiniquil's reefs with Mainor, Steven, and family.",
                "Lee las experiencias reales de viajeros y buzos locales que han explorado los arrecifes de Cuajiniquil con Mainor, Steven y su familia."
              )}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev, idx) => (
              <Reveal
                key={idx}
                variant="up"
                delay={idx * 0.1}
                className="bg-card/70 border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-400/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed italic mb-6">
                    "{rev.quote}"
                  </p>
                </div>
                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{rev.name}</h4>
                    <p className="text-2xs text-cyan-300">{rev.role}</p>
                  </div>
                  <span className="text-2xs px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 font-semibold border border-cyan-500/20">
                    5.0 ★
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT & BOOKING FORM SECTION */}
      <section id="contact" data-section="contact" className="py-24 bg-[#040f1a] relative border-t border-white/10">
        <div className="w-content-width mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Reveal variant="up" className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                <Send className="w-4 h-4" />
                <span>{t("Reservations & Inquiries", "Reservas y Consultas")}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {t("Ready to Explore ", "¿Listo Para Explorar ")}
                <span className="font-accent italic font-normal text-cyan-300">
                  {t("Cuajiniquil Underwater?", "el Fondo Marino de Cuajiniquil?")}
                </span>
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {t(
                  "Send us a message or contact us on WhatsApp to check availability, short-notice dive dates, or ask any questions. We reply promptly!",
                  "Envíanos un mensaje o escríbenos por WhatsApp para consultar disponibilidad, salidas con poco tiempo de anticipación o dudas. ¡Te responderemos con gusto!"
                )}
              </p>

              <div className="pt-4 space-y-4 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{t("WhatsApp / Direct Phone", "WhatsApp / Teléfono Directo")}</div>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline font-semibold">
                      +506 8984 8836
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{t("Direct Email", "Correo Electrónico")}</div>
                    <a href="mailto:minorlara@hotmail.com" className="text-cyan-300 hover:underline font-semibold">
                      minorlara@hotmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{t("Dive Center Location", "Ubicación")}</div>
                    <a
                      href="https://maps.google.com/?q=Cuajiniquil+Guanacaste+Costa+Rica"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 hover:underline font-semibold flex items-center gap-1.5 mt-0.5"
                    >
                      <span>Cuajiniquil, Santa Elena, Guanacaste, Costa Rica</span>
                      <ExternalLink className="w-3.5 h-3.5 inline" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{t("Daily Operating Hours", "Horario de Atención")}</div>
                    <div>{t("Daily 6:30 AM – 6:00 PM", "Todos los días 6:30 AM – 6:00 PM")}</div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* FORM COMPONENT USING useSiteForm */}
            <Reveal variant="up" delay={0.2} className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl">
              <form onSubmit={form.onSubmit} className="space-y-4">
                {form.honeypot}

                {form.sent ? (
                  <div className="p-8 text-center bg-cyan-950/60 border border-cyan-500/40 rounded-2xl space-y-4">
                    <CheckCircle className="w-12 h-12 text-cyan-400 mx-auto" />
                    <h3 className="text-xl font-bold text-white">
                      {t("Thank You!", "¡Muchas Gracias!")}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {t(
                        "Your dive inquiry has been sent to Mainor and the team. We will get back to you right away!",
                        "Tu consulta ha sido enviada a Mainor y al equipo. ¡Te responderemos de inmediato!"
                      )}
                    </p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t("Full Name", "Nombre Completo")} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder={t("e.g. Alex Morgan", "Ej. Alejandro Morgan")}
                        className="w-full bg-[#030a12] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {t("Email Address", "Correo Electrónico")} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder=""
                          className="w-full bg-[#030a12] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {t("WhatsApp / Phone", "WhatsApp / Teléfono")}
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+1 555 123 4567"
                          className="w-full bg-[#030a12] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {t("Requested Date", "Fecha Deseada")}
                        </label>
                        <input
                          type="date"
                          name="date"
                          className="w-full bg-[#030a12] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {t("Certification Level", "Nivel de Certificación")}
                        </label>
                        <select
                          name="level"
                          className="w-full bg-[#030a12] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                        >
                          <option value="Non-diver / Beginner">{t("Non-Diver / Beginner", "Sin Certificación / Principiante")}</option>
                          <option value="Open Water Diver">Open Water Diver</option>
                          <option value="Advanced Open Water">Advanced Open Water</option>
                          <option value="Rescue / Divemaster">Rescue / Divemaster</option>
                          <option value="Snorkeling Only">{t("Snorkeling Only", "Solo Snorkel")}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t("Message & Dive Preferences", "Mensaje y Preferencias")} *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder={t(
                          "Tell us how many divers, your preferred dates, or if you need short-notice booking...",
                          "Cuéntanos cuántos buzos son, tus fechas preferidas o si necesitas reserva a corto plazo..."
                        )}
                        className="w-full bg-[#030a12] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    {form.failed && (
                      <div className="p-3 bg-red-950/60 border border-red-500/30 rounded-xl text-2xs text-red-300 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <span>{form.error || t("Sending failed. Please try again.", "Error al enviar. Por favor intente de nuevo.")}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={form.sending}
                      className="primary-button w-full py-3 rounded-xl text-xs font-bold text-white shadow-lg flex items-center justify-center gap-2"
                    >
                      {form.sending ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>{t("Sending...", "Enviando...")}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{t("Submit Dive Reservation", "Enviar Reserva de Buceo")}</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
