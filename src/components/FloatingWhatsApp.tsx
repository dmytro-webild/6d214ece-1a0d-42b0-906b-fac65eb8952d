import { MessageSquare } from "lucide-react";
import { useLanguage } from "@/utils/language";

export default function FloatingWhatsApp() {
  const { t } = useLanguage();
  const whatsappUrl = "https://wa.me/50689848836?text=Hello%20Centro%20de%20Buceo%20Cuajiniquil,%20I%20would%20like%20to%20book%20a%20dive!";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group border border-white/20"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare className="w-5 h-5 fill-current text-white" />
      <span className="text-xs font-bold tracking-wide hidden sm:inline-block">
        {t("Chat on WhatsApp", "Hablar por WhatsApp")}
      </span>
    </a>
  );
}
