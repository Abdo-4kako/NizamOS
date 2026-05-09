"use client";
import * as XLSX from "xlsx";
import { Download } from "lucide-react";

interface ExportProps {
  data: Record<string, unknown>[];
  fileName: string;
}

export default function ExportButton({ data, fileName }: ExportProps) {
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Stock");
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  };

  return (
    <button 
      onClick={exportToExcel}
      className="flex items-center gap-2 px-4 py-2 bg-[#ffffff0a] hover:bg-[#ffffff12] border border-[#ffffff12] rounded-lg text-white transition-all text-sm font-bold"
    >
      <Download size={18} /> تصدير إكسيل
    </button>
  );
}