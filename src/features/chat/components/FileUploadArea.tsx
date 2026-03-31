import { RefObject } from 'react';
import { Label } from '@/components/ui/label';
import { Upload, X, FileText, Image as ImageIcon } from 'lucide-react';

interface FileUploadAreaProps {
  selectedFile: File | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: () => void;
}

export function FileUploadArea({
  selectedFile,
  fileInputRef,
  onFileChange,
  onRemoveFile
}: FileUploadAreaProps) {
  return (
    <div className="space-y-2">
      <Label className="text-slate-300">
        Archivo de referencia (opcional)
      </Label>
      <div className="space-y-3">
        {selectedFile ? (
          <div className="flex items-center gap-3 bg-slate-700/50 rounded-xl p-4">
            {selectedFile.type === 'application/pdf' ? (
              <FileText className="h-8 w-8 text-red-400" />
            ) : (
              <ImageIcon className="h-8 w-8 text-blue-400" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">
                {selectedFile.name}
              </p>
              <p className="text-xs text-slate-400">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={onRemoveFile}
              className="p-1 hover:bg-slate-600 rounded"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full border-2 border-dashed border-slate-600 rounded-xl p-6 text-center cursor-pointer hover:border-purple-500/50 hover:bg-slate-700/30 transition-all"
          >
            <Upload className="h-8 w-8 mx-auto text-slate-400 mb-2" />
            <p className="text-sm text-slate-400">
              Haz clic para subir un archivo
            </p>
            <p className="text-xs text-slate-500 mt-1">
              PDF o imagen (PNG, JPG, WEBP) - Máx. 10MB
            </p>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,image/png,image/jpeg,image/jpg,image/webp"
          onChange={onFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}
