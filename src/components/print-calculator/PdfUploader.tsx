import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { PdfFileInfo } from '../../types';
import { inspectPdfFile } from '../../utils/pdfHelper';
import { formatFileSize } from '../../utils/formatters';

interface PdfUploaderProps {
  pdfInfo: PdfFileInfo | null;
  onPdfLoaded: (info: PdfFileInfo) => void;
  onClearPdf: () => void;
  pageCount: number;
  onPageCountChange: (count: number) => void;
}

export const PdfUploader: React.FC<PdfUploaderProps> = ({
  pdfInfo,
  onPdfLoaded,
  onClearPdf,
  pageCount,
  onPageCountChange,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleProcessFile = async (file: File) => {
    setErrorMessage(null);
    setIsProcessing(true);

    try {
      const result = await inspectPdfFile(file);
      if (result.success && result.info) {
        onPdfLoaded(result.info);
      } else {
        setErrorMessage(result.error || 'Failed to process PDF.');
      }
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage('Unexpected error inspecting PDF file.');
    } finally {
      setIsProcessing(false);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleProcessFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">
              1
            </span>
            Upload Document (PDF)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Auto-detects page count instantly. Your files are private and encrypted.
          </p>
        </div>

        {/* Demo / Sample PDF Quick Test Button */}
        {!pdfInfo && (
          <button
            type="button"
            onClick={() => {
              onPdfLoaded({
                name: 'Sample_University_Thesis_2026.pdf',
                size: 3420000,
                pageCount: 52,
              });
            }}
            className="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1.5 rounded-lg transition-colors"
          >
            ⚡ Test with Sample PDF (52 pgs)
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={onFileInputChange}
      />

      {!pdfInfo ? (
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all duration-200 group ${
            isDragging
              ? 'border-emerald-500 bg-emerald-50/60 scale-[1.01]'
              : 'border-slate-300 hover:border-emerald-500 hover:bg-slate-50/70 bg-white'
          }`}
        >
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center py-6 space-y-3">
              <RefreshCw className="w-10 h-10 text-emerald-600 animate-spin" />
              <p className="text-sm font-semibold text-slate-700">Reading & counting PDF pages...</p>
              <p className="text-xs text-slate-400">Parsing document structure locally</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-100 transition-all shadow-sm">
                <Upload className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-slate-800">
                  <span className="text-emerald-700 underline font-bold">Click to upload</span> or drag & drop PDF
                </p>
                <p className="text-xs text-slate-500">
                  Supported format: <span className="font-semibold text-slate-700">.PDF</span> (Books, Theses, Notes, Documents) up to 150MB
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Instant Page Count
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                  🔒 100% Client-side Security
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* File Details Card */
        <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/20">
              <FileText className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold text-slate-900 truncate max-w-xs sm:max-w-md text-sm sm:text-base">
                  {pdfInfo.name}
                </h4>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                  {pdfInfo.pageCount} Pages Auto-Detected
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Size: {formatFileSize(pdfInfo.size)} • Verified PDF document
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-semibold px-3 py-2 rounded-xl text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm"
            >
              Replace PDF
            </button>
            <button
              type="button"
              onClick={onClearPdf}
              className="text-xs font-semibold px-3 py-2 rounded-xl text-red-600 bg-white border border-red-200 hover:bg-red-50 transition-colors shadow-sm"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Error message alert */}
      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-xs text-red-800">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold">Upload Error: </span>
            {errorMessage}
          </div>
        </div>
      )}

      {/* Manual Page Count Adjuster (Useful if customer wants to test custom page numbers or print specific section) */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <Layers className="w-4 h-4 text-emerald-600" />
          <span>
            Document Page Count: <strong className="text-slate-900 text-sm">{pageCount}</strong> pages
          </span>
          {pdfInfo && pageCount !== pdfInfo.pageCount && (
            <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
              Modified from {pdfInfo.pageCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-slate-500 text-[11px]">Adjust pages:</span>
          <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
            <button
              type="button"
              disabled={pageCount <= 1}
              onClick={() => onPageCountChange(Math.max(1, pageCount - 1))}
              className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 disabled:opacity-40 font-bold"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              max="5000"
              value={pageCount}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1;
                onPageCountChange(Math.max(1, val));
              }}
              aria-label="Document Page Count"
              className="w-14 text-center font-bold text-slate-800 text-xs py-1 border-x border-slate-200 focus:outline-none focus:bg-emerald-50"
            />
            <button
              type="button"
              onClick={() => onPageCountChange(pageCount + 1)}
              className="px-2.5 py-1 text-slate-600 hover:bg-slate-100 font-bold"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
