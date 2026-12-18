import React from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';

const REPORT_PDF_PATH = '/Immune_System/Technical_Report_Immune_System.pdf';

export const TechnicalReportView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Bar with Title, Download PDF & Open in New Tab */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#09318D]">
            Physiology for Engineers &middot; Course Documentation
          </p>
          <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">Technical Report</h2>
          <p className="text-xs text-slate-500 mt-1">
            Full engineering write-up covering immune physiology, mathematical modeling, and
            simulation analysis.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <a
            href={REPORT_PDF_PATH}
            download="Technical_Report_Immune_System.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#09318D] hover:bg-[#0c3eb0] rounded-lg transition-colors shadow-xs whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#FD91CC]" />
            <span>Download PDF</span>
          </a>

          <a
            href={REPORT_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#09318D] bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-4 h-4 text-[#0EA5E9]" />
            <span>Open in New Tab</span>
          </a>
        </div>
      </div>

      {/* Embedded Full-Width PDF Viewer */}
      <div className="bg-[#F4F7FB] border border-slate-200 rounded-2xl p-3 sm:p-4 space-y-3">
        <iframe
          src={REPORT_PDF_PATH}
          className="w-full h-[760px] rounded-xl border border-slate-200 bg-white"
          title="Technical Report PDF"
        />

        {/* Graceful Fallback Bar if Browser Blocks Inline PDF Rendering */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2 py-1 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#09318D] shrink-0" />
            <span>
              If your browser does not display the embedded PDF preview above, you can open or
              download the document directly.
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={REPORT_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#09318D] hover:underline"
            >
              Open PDF in New Tab
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={REPORT_PDF_PATH}
              download="Technical_Report_Immune_System.pdf"
              className="font-semibold text-[#09318D] hover:underline"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
