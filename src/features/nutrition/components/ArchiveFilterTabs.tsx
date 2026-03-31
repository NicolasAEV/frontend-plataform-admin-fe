import { Button } from '@/components/ui/button';
import { Archive } from 'lucide-react';
import type { ArchiveFilter } from '../hooks/useNutritionPageState';

interface ArchiveFilterTabsProps {
  readonly currentFilter: ArchiveFilter;
  readonly onFilterChange: (filter: ArchiveFilter) => void;
}

export function ArchiveFilterTabs({ currentFilter, onFilterChange }: ArchiveFilterTabsProps) {
  const getButtonClass = (filter: ArchiveFilter) => {
    const baseClass = 'rounded-none border-0';
    const activeClass = 'bg-purple-500/20 text-purple-400';
    const inactiveClass = 'text-slate-300 hover:bg-slate-700 hover:text-white';
    
    return `${baseClass} ${currentFilter === filter ? activeClass : inactiveClass}`;
  };

  return (
    <div className="flex rounded-lg overflow-hidden border border-slate-600">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onFilterChange('active')}
        className={getButtonClass('active')}
      >
        Activos
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onFilterChange('archived')}
        className={`${getButtonClass('archived')} border-x border-slate-600`}
      >
        <Archive className="h-4 w-4 mr-1" />
        Archivados
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onFilterChange('all')}
        className={getButtonClass('all')}
      >
        Todos
      </Button>
    </div>
  );
}
