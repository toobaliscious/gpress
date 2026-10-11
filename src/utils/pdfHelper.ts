import { PDFDocument } from 'pdf-lib';
import { PdfFileInfo } from '../types';

export interface PdfInspectionResult {
  success: boolean;
  info?: PdfFileInfo;
  error?: string;
}

/**
 * Inspects an uploaded PDF file and extracts page count and metadata client-side.
 */
export async function inspectPdfFile(file: File): Promise<PdfInspectionResult> {
  if (!file) {
    return { success: false, error: 'No file provided' };
  }

  // Validate MIME or extension
  const isPdfType = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType) {
    return {
      success: false,
      error: 'Please upload a valid PDF document (.pdf file format).',
    };
  }

  // Check file size (e.g. max 150MB)
  const maxBytes = 150 * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      success: false,
      error: 'File size exceeds maximum limit of 150MB. Please contact us via WhatsApp for larger files.',
    };
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    
    // Load with pdf-lib without decrypting / modifying
    const pdfDoc = await PDFDocument.load(arrayBuffer, {
      ignoreEncryption: true,
      updateMetadata: false,
    });

    const pageCount = pdfDoc.getPageCount();

    if (pageCount <= 0) {
      return {
        success: false,
        error: 'PDF contains no readable pages.',
      };
    }

    return {
      success: true,
      info: {
        name: file.name,
        size: file.size,
        pageCount,
        rawFile: file,
      },
    };
  } catch (err: unknown) {
    console.error('Error parsing PDF:', err);
    const errorMessage = err instanceof Error ? err.message : 'Unknown parsing error';
    
    // Check if password protected
    if (errorMessage.toLowerCase().includes('password') || errorMessage.toLowerCase().includes('encrypt')) {
      return {
        success: false,
        error: 'This PDF is password protected. Please remove the password and upload again.',
      };
    }

    return {
      success: false,
      error: 'Could not read PDF pages. The file might be corrupted or in an unsupported format.',
    };
  }
}
