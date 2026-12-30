import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  label: string;
  message: string;
}

export function FloatingWhatsApp({ label, message }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full sm:rounded-xl bg-[#0B2545] text-white border border-white/15 shadow-[0_8px_24px_rgba(11,37,69,0.25)] hover:bg-[#13A89E] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
    >
      <MessageCircle className="w-5 h-5 text-[#5EEAD4] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">{label}</span>
    </a>
  );
}
