import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  items: { label: string; onClick?: () => void }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-mono">
      {items.map((item, i) => (
        <div key={item.label} className="flex items-center gap-3">
          {i > 0 && <ChevronRight size={10} className="opacity-30" />}
          {item.onClick ? (
            <button 
              className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
              onClick={item.onClick}
            >
              {item.label}
            </button>
          ) : (
            <span className="font-bold text-tamra-600">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
