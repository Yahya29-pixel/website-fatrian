import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppCtaProps {
  label: string;
  message: string;
  variant?: 'primary' | 'navy' | 'outline' | 'dark-surface';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
}

export function WhatsAppCta({
  label,
  message,
  variant = 'primary',
  size = 'md',
  className = '',
  showIcon = true,
}: WhatsAppCtaProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 text-center max-w-full sm:whitespace-nowrap sm:shrink-0 leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]';

  const sizeStyles =
    size === 'sm'
      ? 'px-4 py-2 text-xs'
      : size === 'lg'
        ? 'px-5 sm:px-6 py-3.5 text-sm sm:text-base min-h-[44px]'
        : 'px-4 sm:px-5 py-2.5 text-sm min-h-[42px]';

  const variantStyles = {
    primary:
      'bg-[#13A89E] text-white hover:bg-[#0F8C84] shadow-sm',
    navy:
      'bg-[#0B2545] text-white hover:bg-[#143661] shadow-sm',
    outline:
      'bg-white text-[#0B2545] border border-[#CBD5E1] hover:border-[#13A89E] hover:text-[#0B7A72]',
    'dark-surface':
      'bg-[#13A89E] text-white hover:bg-[#16BFB4]',
  }[variant];

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
    >
      {showIcon && <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}
