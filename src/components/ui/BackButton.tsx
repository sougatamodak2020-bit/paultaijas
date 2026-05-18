import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  onClick: () => void;
  label?: string;
}

export default function BackButton({ onClick, label = "Back" }: BackButtonProps) {
  return (
    <button 
      onClick={onClick}
      className="group flex items-center gap-3 font-display text-[11px] uppercase tracking-[0.3em] font-bold text-kansa-900/40 hover:text-kansa-900 transition-all"
    >
      <div className="w-8 h-8 rounded-full border border-rajat-200 flex items-center justify-center group-hover:bg-kansa-900 group-hover:text-white transition-all duration-500">
        <ArrowLeft size={14} />
      </div>
      {label}
    </button>
  );
}
