import React, { useRef, useState } from 'react';
import { FileText, Upload, X, CheckCircle2, AlertCircle, ShieldAlert } from 'lucide-react';
import { formatFileSize } from '../../lib/utils';

export interface SimulatedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'uploading' | 'complete';
}

interface DocumentUploadDemoProps {
  label: string;
  helperText?: string;
  acceptedExtensions?: string[];
  maxSizeMB?: number;
  multiple?: boolean;
  files: SimulatedFile[];
  onChange: (files: SimulatedFile[]) => void;
  onOpenSecurityNote?: () => void;
}

export const DocumentUploadDemo: React.FC<DocumentUploadDemoProps> = ({
  label,
  helperText = 'Accepted formats: PDF, DOCX, JPG, PNG. Local browser simulation only — files are not transmitted to any server.',
  acceptedExtensions = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'],
  maxSizeMB = 10,
  multiple = false,
  files,
  onChange,
  onOpenSecurityNote,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const simulateProgress = (newEntries: SimulatedFile[], baseList: SimulatedFile[]) => {
    let currentList = multiple ? [...baseList, ...newEntries] : [...newEntries];
    onChange(currentList);

    newEntries.forEach((entry) => {
      let pct = 20;
      const timer = window.setInterval(() => {
        pct += 30;
        if (pct >= 100) {
          window.clearInterval(timer);
          currentList = currentList.map((f) =>
            f.id === entry.id ? { ...f, progress: 100, status: 'complete' } : f
          );
          onChange([...currentList]);
        } else {
          currentList = currentList.map((f) =>
            f.id === entry.id ? { ...f, progress: pct } : f
          );
          onChange([...currentList]);
        }
      }, 140);
    });
  };

  const handleSelectedList = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const maxBytes = maxSizeMB * 1024 * 1024;
    const validEntries: SimulatedFile[] = [];

    Array.from(fileList).forEach((file) => {
      const lowerName = file.name.toLowerCase();
      const hasValidExt = acceptedExtensions.some((ext) => lowerName.endsWith(ext));
      if (!hasValidExt) {
        setError(
          `"${file.name}" uses an unsupported format. Please select ${acceptedExtensions.join(', ')}.`
        );
        return;
      }
      if (file.size > maxBytes) {
        setError(`"${file.name}" exceeds the ${maxSizeMB} MB demonstration limit.`);
        return;
      }

      validEntries.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        progress: 20,
        status: 'uploading',
      });
    });

    if (validEntries.length > 0) {
      simulateProgress(validEntries, files);
    }

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const removeFile = (id: string) => {
    onChange(files.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label className="block text-xs uppercase tracking-wideLabel text-charcoal font-semibold">
          {label}
        </label>
        <span className="text-[11px] text-muted">
          Max {maxSizeMB} MB per file · {acceptedExtensions.join(', ').toUpperCase()}
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleSelectedList(e.dataTransfer.files);
        }}
        className={`border border-dashed transition-colors p-5 sm:p-6 bg-ivory/70 ${
          isDragging ? 'border-olive bg-linen/70' : 'border-stone hover:border-charcoal/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept={acceptedExtensions.join(',')}
          onChange={(e) => handleSelectedList(e.target.files)}
          className="sr-only"
          id={`upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 shrink-0 bg-linen border border-stone flex items-center justify-center text-olive">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-charcoal">
                Select {multiple ? 'documents' : 'a document'} or drag and drop here
              </p>
              <p className="text-xs text-muted mt-0.5 leading-relaxed">{helperText}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="shrink-0 px-4 py-2.5 border border-charcoal text-xs uppercase tracking-editorial text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
          >
            Choose {multiple ? 'Files' : 'File'}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 text-xs text-terracotta bg-terracotta/10 border border-terracotta/30 px-3.5 py-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {files.length > 0 && (
        <ul className="space-y-2.5" aria-label="Selected demonstration files">
          {files.map((file) => (
            <li
              key={file.id}
              className="border border-stone bg-white/80 px-4 py-3 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-olive shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate">{file.name}</p>
                    <p className="text-[11px] text-muted">
                      {formatFileSize(file.size)} ·{' '}
                      {file.status === 'complete'
                        ? 'Ready for demonstration review (local memory only)'
                        : `Validating locally (${file.progress}%)`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {file.status === 'complete' && (
                    <CheckCircle2 className="w-4 h-4 text-olive" aria-label="Ready" />
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    aria-label={`Remove ${file.name}`}
                    className="p-1.5 text-muted hover:text-charcoal border border-transparent hover:border-stone transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="w-full h-1 bg-linen overflow-hidden">
                <div
                  className="h-full bg-olive transition-all duration-200"
                  style={{ width: `${file.progress}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-start gap-2 pt-1 text-[11px] text-muted leading-relaxed">
        <ShieldAlert className="w-3.5 h-3.5 text-olive shrink-0 mt-0.5" />
        <span>
          <strong className="font-medium text-charcoal">Frontend Demonstration Notice:</strong>{' '}
          Files remain strictly in your browser and are never uploaded or encrypted on a server.{' '}
          {onOpenSecurityNote && (
            <button
              type="button"
              onClick={onOpenSecurityNote}
              className="underline text-olive hover:text-charcoal transition-colors"
            >
              View proposed production security architecture
            </button>
          )}
        </span>
      </div>
    </div>
  );
};
