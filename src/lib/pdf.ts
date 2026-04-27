import * as pdfjs from 'pdfjs-dist';

// Use unpkg CDN for reliable worker loading that matches the package version
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let text = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items.map((item: any) => item.str);
      text += strings.join(' ') + '\n';
    }

    if (!text.trim()) {
      throw new Error("No text content found in the PDF. It might be a scanned image or protected.");
    }

    return text;
  } catch (error) {
    console.error("PDF Extraction Error:", error);
    throw error;
  }
}

export async function extractTextFromDocx(file: File): Promise<string> {
  // Simple fallback for DOCX for now, as mammoth/docx-parser might be needed
  // In a real app we'd use mammoth.js. Here we'll handle basic text or just prompt use PDF.
  return "Currently only PDF analysis is fully supported for modern neural extraction. Please convert your DOCX to PDF for best results.";
}
