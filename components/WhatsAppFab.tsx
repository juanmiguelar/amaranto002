import { MessageCircle } from "lucide-react";

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/50685181520"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg shadow-green-900/20 hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
    </a>
  );
}
