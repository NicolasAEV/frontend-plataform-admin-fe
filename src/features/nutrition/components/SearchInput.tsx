import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface SearchInputProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder = 'Buscar...' }: SearchInputProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
      <Input
        placeholder={placeholder}
        className="pl-10 bg-slate-800/70 backdrop-blur border-slate-700 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
