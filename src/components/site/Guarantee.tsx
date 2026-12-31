import { ShieldCheck } from 'lucide-react';

export const guaranteeText =
  "Pay per milestone, and if a milestone doesn't match the scope, I fix it free before you pay.";

type Props = {
  tone?: 'light' | 'dark';
  className?: string;
};

export default function Guarantee({ tone = 'light', className = '' }: Props) {
  const color = tone === 'dark' ? 'text-paper/80' : 'text-muted';
  const icon = tone === 'dark' ? 'text-paper' : 'text-accent';
  return (
    <p className={`flex max-w-xl items-start gap-2 text-[15px] leading-relaxed ${color} ${className}`}>
      <ShieldCheck className={`mt-[3px] h-4 w-4 shrink-0 ${icon}`} aria-hidden="true" />
      <span>{guaranteeText}</span>
    </p>
  );
}
