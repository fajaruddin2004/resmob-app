import React, { useState } from 'react';
import { X, Printer, Copy, Check, FileText } from 'lucide-react';

export default function LPDocumentModal({ report, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!report) return null;

  const documentNo = `STPL-PK/LP-${report.id}/V/2026/DITRESKRIMUM`;
  const todayDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Structuring the data specifically for the User's Bin Ops database import format
  const binOpsDataString = `=== DATA ENTRY LP KRIMUM BIN OPS POLDA SULTRA ===
NO_LP     : ${documentNo}
TANGGAL   : ${new Date().toISOString().split('T')[0]}
PELAPOR   : ${report.nama_pelapor.toUpperCase()}
NO_HP     : ${report.no_hp_pelapor}
NO_RANGKA : ${report.no_rangka}
NO_MESIN  : ${report.no_mesin}
TKP       : ${report.alamat_tkp.toUpperCase()}
WILAYAH   : POLRES KENDARI (ID: ${report.polres_id})
STATUS    : RECOVERED (SELESAI KASUS)
TEMUAN_BY : SUBDIT III RESMOB POLDA SULTRA
=================================================`;

  const handleCopyBinOps = () => {
    navigator.clipboard.writeText(binOpsDataString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200 overflow-y-auto">
      {/* Modal Container */}
      <div className="bg-[#0d1527] border border-[#FFB700]/30 rounded-2xl w-full max-w-3xl shadow-glow-gold flex flex-col z-50 print:bg-white print:border-none print:shadow-none print:text-black">
        
        {/* Modal Header (Non-printable) */}
        <div className="flex items-center justify-between p-5 border-b border-[#1e293b] print:hidden">
          <div className="flex items-center gap-2.5">
            <FileText className="text-[#FFB700] h-5 w-5" />
            <h3 className="text-white font-extrabold text-sm uppercase tracking-wider">
              DITRESKRIMUM POLDA SULTRA — TERBITKAN LP BIN OPS
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-tactical-muted hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Document Area */}
        <div className="p-8 overflow-y-auto flex-1 max-h-[75vh] print:max-h-full print:p-0 print:overflow-visible custom-scrollbar">
          
          {/* Official Police Letter Layout */}
          <div className="bg-slate-950/40 border border-[#1e293b] p-8 rounded-xl font-serif text-slate-200 print:bg-white print:border-none print:text-black print:p-0 print:rounded-none">
            
            {/* Header Letterhead */}
            <div className="flex justify-between items-center border-b-4 border-double border-slate-300 pb-5 mb-6 print:border-black">
              {/* Logo / Emblem */}
              <div className="w-16 h-16 flex items-center justify-center border-2 border-[#FFB700] rounded-full p-1 print:border-black">
                <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 10 L85 25 C85 65, 68 85, 50 95 C32 85, 15 65, 15 25 Z" fill="none" stroke="currentColor" strokeWidth="6" className="text-[#FFB700] print:text-black"/>
                  <text x="36" y="62" fill="currentColor" fontSize="36" fontWeight="900" fontFamily="serif" className="text-[#FFB700] print:text-black">P</text>
                </svg>
              </div>
              <div className="flex-1 text-center font-sans">
                <h4 className="text-xs font-bold uppercase tracking-widest leading-tight">KEPOLISIAN NEGARA REPUBLIK INDONESIA</h4>
                <h3 className="text-sm font-black uppercase tracking-wider mt-0.5 leading-tight">DAERAH SULAWESI TENGGARA</h3>
                <h2 className="text-base font-black uppercase tracking-widest mt-1 glow-text-gold print:text-black leading-tight">DIREKTORAT RESERSE KRIMINAL UMUM</h2>
                <p className="text-[9px] text-tactical-muted uppercase font-bold tracking-wider mt-0.5 print:text-slate-500">Subdit III Resmob — Jalan H. Alala No. 1, Kota Kendari</p>
              </div>
              <div className="w-16 h-16" /> {/* Placeholder for balance */}
            </div>

            {/* Document Title */}
            <div className="text-center mb-8">
              <h1 className="text-base font-black uppercase tracking-wider underline leading-normal">
                SURAT TANDA PENERIMAAN LAPORAN PENEMUAN KENDARAAN (STPL-PK)
              </h1>
              <p className="text-xs font-mono font-bold tracking-widest text-[#FFB700] print:text-black mt-1">
                NOMOR: {documentNo}
              </p>
            </div>

            {/* Document Body */}
            <div className="space-y-5 text-xs md:text-sm leading-relaxed text-justify font-sans print:text-black">
              <p>
                Rujukan berdasarkan Laporan Kehilangan Ranmor yang terdaftar pada sistem jaringan interkoneksi Kepolisian Daerah Sulawesi Tenggara (**PATRON SULTRA**), dengan ini menyatakan bahwa Tim Resmob Subdit III Ditreskrimum Polda Sultra telah melakukan tindakan hukum dan berhasil **menemukan serta mengamankan** 1 (satu) unit kendaraan bermotor dengan perincian sebagai berikut:
              </p>

              {/* Vehicle Specifications */}
              <div className="bg-[#050a10]/50 border border-[#1e293b] p-4 rounded-xl space-y-2.5 font-mono print:bg-white print:border-black print:text-black">
                <div className="grid grid-cols-3 gap-2">
                  <span className="text-tactical-muted font-sans font-bold">1. NAMA PELAPOR</span>
                  <span className="col-span-2 text-white font-extrabold print:text-black">: {report.nama_pelapor.toUpperCase()}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#1e293b]/50 pt-2 print:border-black">
                  <span className="text-tactical-muted font-sans font-bold">2. NOMOR HP</span>
                  <span className="col-span-2 text-white font-bold print:text-black">: {report.no_hp_pelapor}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#1e293b]/50 pt-2 print:border-black">
                  <span className="text-tactical-muted font-sans font-bold">3. NOMOR RANGKA</span>
                  <span className="col-span-2 text-[#FFB700] font-black print:text-black">: {report.no_rangka}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#1e293b]/50 pt-2 print:border-black">
                  <span className="text-tactical-muted font-sans font-bold">4. NOMOR MESIN</span>
                  <span className="col-span-2 text-[#FFB700] font-black print:text-black">: {report.no_mesin}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#1e293b]/50 pt-2 print:border-black">
                  <span className="text-tactical-muted font-sans font-bold">5. TKP HILANG</span>
                  <span className="col-span-2 text-white font-bold print:text-black truncate">: {report.alamat_tkp.toUpperCase()}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#1e293b]/50 pt-2 print:border-black">
                  <span className="text-tactical-muted font-sans font-bold">6. PETUGAS PENGAMAN</span>
                  <span className="col-span-2 text-emerald-400 font-extrabold print:text-black">: RESMOB SULTRA / WILAYAH POLRES ID: {report.polres_id}</span>
                </div>
              </div>

              <p>
                Status pencarian barang tersebut di atas dinyatakan **DITUTUP / SELESAI** dan kendaraan bermotor tersebut telah diamankan di kantor Subdit III Ditreskrimum Polda Sultra guna proses serah terima kembali kepada pemilik sah yang bersangkutan.
              </p>
              
              <p>
                Demikian Surat Tanda Penerimaan Laporan Penemuan ini diterbitkan untuk dipergunakan seperlunya dan diinput ke dalam **Sistem Database Administrasi Bin Ops Ditreskrimum Polda Sultra**.
              </p>
            </div>

            {/* Signature Section */}
            <div className="mt-12 flex justify-end text-xs md:text-sm font-sans print:text-black">
              <div className="text-center w-64 space-y-12">
                <div>
                  <p className="font-bold">Kendari, {todayDate}</p>
                  <p className="font-extrabold uppercase mt-1">a.n. DIREKTUR RESERSE KRIMINAL UMUM</p>
                  <p className="font-bold text-tactical-muted print:text-slate-500">KANIT RESMOB SUBDIT III</p>
                </div>
                
                <div>
                  <p className="font-black text-white underline tracking-wide print:text-black">KOMBES POL JHON DOE, S.I.K.</p>
                  <p className="text-[10px] text-tactical-muted font-mono print:text-slate-500">NRP. 00000000</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Footer Controls (Non-printable) */}
        <div className="p-5 border-t border-[#1e293b] flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#050a10]/50 rounded-b-2xl print:hidden">
          {/* Bin Ops Copy Trigger */}
          <button
            onClick={handleCopyBinOps}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-all ${
              copied
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-[#1e293b]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>SALIN DATA BIN OPS BERHASIL!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>SALIN DATA UNTUK INPUT BIN OPS</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-[#007BFF] hover:bg-[#0056b3] text-white rounded-xl font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-all shadow-lg shadow-[#007BFF]/20 hover:-translate-y-0.5"
            >
              <Printer className="h-4 w-4" />
              <span>CETAK SURAT (PRINT/PDF)</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl font-bold text-xs tracking-wider uppercase transition-all border border-[#1e293b]"
            >
              TUTUP
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
