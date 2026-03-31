import { Button } from '@/components/ui/button';

interface PaginationControlsProps {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly onPrevPage: () => void;
  readonly onNextPage: () => void;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2">
      <Button
        variant="outline"
        className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-purple-500"
        onClick={onPrevPage}
        disabled={currentPage === 1}
      >
        Anterior
      </Button>
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-300">
          Página {currentPage} de {totalPages}
        </span>
      </div>
      <Button
        variant="outline"
        className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-purple-500"
        onClick={onNextPage}
        disabled={currentPage === totalPages}
      >
        Siguiente
      </Button>
    </div>
  );
}
