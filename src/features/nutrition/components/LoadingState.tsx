interface LoadingStateProps {
  readonly message?: string;
}

export function LoadingState({ message = 'Cargando...' }: LoadingStateProps) {
  return (
    <div className="text-center py-12">
      <p className="text-slate-300">{message}</p>
    </div>
  );
}
