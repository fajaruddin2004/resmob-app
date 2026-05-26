import React, { useState } from 'react';
import { addReport } from '../utils/mockDb';
import { broadcastEvent, playSuccessBeep } from '../utils/realtime';
import { ShieldAlert, Send, FileText, CheckCircle2, User, Phone, Calendar, MapPin, Hash, Sparkles } from 'lucide-react';

export default function ReportForm({ user, onReportAdded }) {
  const today = new Date().toISOString().split('T')[0];
  const [formData, setFormData] = useState({
    nama_pelapor: '',
    no_hp_pelapor: '',
    tanggal_lapor: today,
    alamat_tkp: '',
    no_mesin: '',
    no_rangka: '',
    keterangan: ''
  });

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Validations:
    if (name === 'no_hp_pelapor') {
      // Allow only numbers
      const cleanValue = value.replace(/[^0-9]/g, '');
      setFormData(prev => ({ ...prev, [name]: cleanValue }));
      return;
    }

    if (name === 'no_mesin' || name === 'no_rangka') {
      // Force uppercase for mechanical numbers
      setFormData(prev => ({ ...prev, [name]: value.toUpperCase() }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Basic requirements check
    if (!formData.nama_pelapor.trim()) return setError("Nama pelapor wajib diisi!");
    if (formData.no_hp_pelapor.length < 9) return setError("Nomor HP pelapor tidak valid (minimal 9 digit)!");
    if (!formData.alamat_tkp.trim()) return setError("Detail alamat TKP wajib diisi!");
    if (!formData.no_mesin.trim()) return setError("Nomor Mesin wajib diisi!");
    if (!formData.no_rangka.trim()) return setError("Nomor Rangka wajib diisi!");

    try {
      // Submit to database - automatically binds the user's Polres ID
      const savedReport = addReport(
        {
          nama_pelapor: formData.nama_pelapor.trim(),
          no_hp_pelapor: formData.no_hp_pelapor.trim(),
          tanggal_lapor: formData.tanggal_lapor,
          alamat_tkp: formData.alamat_tkp.trim(),
          no_mesin: formData.no_mesin.trim(),
          no_rangka: formData.no_rangka.trim(),
          keterangan: formData.keterangan.trim(),
        },
        user.polres_id
      );

      // Trigger Web Audio API Success Tone
      playSuccessBeep();

      // Trigger Real-time Event to Polda Command Center Dashboard via BroadcastChannel
      broadcastEvent("NEW_REPORT", {
        ...savedReport,
        polres_nama: user.polres.nama,
        kode_wilayah: user.polres.kode_wilayah
      });

      // Clear Form on Success
      setFormData({
        nama_pelapor: '',
        no_hp_pelapor: '',
        tanggal_lapor: today,
        alamat_tkp: '',
        no_mesin: '',
        no_rangka: '',
        keterangan: ''
      });

      setSuccess(true);
      if (onReportAdded) onReportAdded();

      setTimeout(() => setSuccess(false), 5000);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="relative border border-tactical-border bg-tactical-panel/80 p-6 corner-markers md:p-8">
      <div className="mb-6 flex items-center justify-between border-b border-tactical-border/60 pb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-red-950/50 p-2 border border-red-500/30 text-red-500">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-wider uppercase text-white font-sans">
              Form Entri Curanmor
            </h2>
            <p className="text-xs text-tactical-muted">Ditreskrimum Polda Sultra</p>
          </div>
        </div>
        <div className="hidden border border-red-500/20 bg-red-950/30 px-3 py-1 text-right md:block">
          <span className="text-[10px] uppercase font-mono tracking-widest text-red-400 block font-bold">
            Terminal Wilayah
          </span>
          <span className="text-sm font-mono text-white font-semibold">
            {user?.polres?.nama || "POLRES TERMINAL"}
          </span>
        </div>
      </div>

      {error && (
        <div className="mb-6 border border-red-500/30 bg-red-950/40 p-4 text-sm text-red-400 flex items-start space-x-3 animate-pulse">
          <ShieldAlert className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-wider block text-xs mb-1">
              Sistem Menolak Entri Data (Duplikasi/Validasi)
            </span>
            <p className="font-mono text-xs leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="mb-6 border border-green-500/30 bg-green-950/40 p-4 text-sm text-green-400 flex items-start space-x-3">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-wider block text-xs mb-1">
              Data Tersimpan & Disinkronkan
            </span>
            <p className="font-mono text-xs">
              Laporan berhasil dicatat dan dipancarkan ke Polda Sultra Command Center secara instan!
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Nama Pelapor */}
          <div>
            <label className="text-xs uppercase font-mono tracking-wider text-tactical-muted block mb-2 font-bold">
              Nama Pelapor <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted border-r border-tactical-border/60 my-1 pr-3">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                name="nama_pelapor"
                value={formData.nama_pelapor}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                className="w-full bg-tactical-bg border border-tactical-border py-2.5 pl-12 pr-4 text-sm font-sans focus:outline-none focus:border-red-500/50 text-white placeholder-tactical-muted/60 transition-colors"
                required
              />
            </div>
          </div>

          {/* No HP Pelapor */}
          <div>
            <label className="text-xs uppercase font-mono tracking-wider text-tactical-muted block mb-2 font-bold">
              No. HP Pelapor <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted border-r border-tactical-border/60 my-1 pr-3">
                <Phone className="h-4 w-4" />
              </span>
              <input
                type="text"
                name="no_hp_pelapor"
                value={formData.no_hp_pelapor}
                onChange={handleChange}
                placeholder="081xxxxxxxx"
                className="w-full bg-tactical-bg border border-tactical-border py-2.5 pl-12 pr-4 text-sm font-mono focus:outline-none focus:border-red-500/50 text-white placeholder-tactical-muted/60 transition-colors"
                required
              />
            </div>
          </div>

          {/* Tanggal Lapor (Default: Hari ini) */}
          <div>
            <label className="text-xs uppercase font-mono tracking-wider text-tactical-muted block mb-2 font-bold">
              Tanggal Lapor <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted border-r border-tactical-border/60 my-1 pr-3">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                type="date"
                name="tanggal_lapor"
                value={formData.tanggal_lapor}
                onChange={handleChange}
                className="w-full bg-tactical-bg border border-tactical-border py-2.5 pl-12 pr-4 text-sm font-mono focus:outline-none focus:border-red-500/50 text-white transition-colors"
                required
              />
            </div>
          </div>

          {/* Alamat Detail TKP */}
          <div>
            <label className="text-xs uppercase font-mono tracking-wider text-tactical-muted block mb-2 font-bold">
              Alamat Detail TKP <span className="text-tactical-muted italic">(Jalan, Lorong, atau Kelurahan)</span> <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted border-r border-tactical-border/60 my-1 pr-3">
                <MapPin className="h-4 w-4" />
              </span>
              <input
                type="text"
                name="alamat_tkp"
                value={formData.alamat_tkp}
                onChange={handleChange}
                placeholder="cth: Jl. Sao-Sao No. 12, Kel. Badiada"
                className="w-full bg-tactical-bg border border-tactical-border py-2.5 pl-12 pr-28 text-sm font-sans focus:outline-none focus:border-red-500/50 text-white placeholder-tactical-muted/60 transition-colors"
                required
              />
              <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs font-mono text-red-400 font-bold bg-red-950/30 border-l border-tactical-border px-3">
                {user?.polres?.kota || "Kab/Kota"}
              </span>
            </div>
          </div>
        </div>

        <div className="border border-tactical-border/40 bg-tactical-bg/50 p-4 space-y-4">
          <div className="text-[11px] font-mono tracking-wider uppercase text-red-500/90 font-bold flex items-center space-x-2">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>IDENTIFIKASI KENDARAAN (VERIFIKASI SISTEM CEGAH DUPLIKASI WILAYAH)</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Nomor Rangka */}
            <div>
              <label className="text-[10px] uppercase font-mono tracking-wider text-tactical-muted block mb-1.5 font-bold">
                Nomor Rangka (Chassis No.) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted border-r border-tactical-border/60 my-1 pr-3">
                  <Hash className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  name="no_rangka"
                  value={formData.no_rangka}
                  onChange={handleChange}
                  placeholder="MH1JM311XXXXXXXX"
                  className="w-full bg-tactical-bg border border-tactical-border py-2 pl-12 pr-4 text-sm font-mono tracking-widest text-white placeholder-tactical-muted/40 uppercase focus:outline-none focus:border-red-500/60 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Nomor Mesin */}
            <div>
              <label className="text-[10px] uppercase font-mono tracking-wider text-tactical-muted block mb-1.5 font-bold">
                Nomor Mesin (Engine No.) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted border-r border-tactical-border/60 my-1 pr-3">
                  <Hash className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  name="no_mesin"
                  value={formData.no_mesin}
                  onChange={handleChange}
                  placeholder="JM31EXXXXXXXX"
                  className="w-full bg-tactical-bg border border-tactical-border py-2 pl-12 pr-4 text-sm font-mono tracking-widest text-white placeholder-tactical-muted/40 uppercase focus:outline-none focus:border-red-500/60 transition-colors"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Keterangan / Ciri Khusus */}
        <div>
          <label className="text-xs uppercase font-mono tracking-wider text-tactical-muted block mb-2 font-bold">
            Keterangan / Ciri-Ciri Khusus Kendaraan
          </label>
          <textarea
            name="keterangan"
            value={formData.keterangan}
            onChange={handleChange}
            placeholder="cth: Warna hitam strip merah, ban tapak lebar, sticker 'Resmob Polda' di body kanan, knalpot bising"
            rows="3"
            className="w-full bg-tactical-bg border border-tactical-border p-3 text-sm font-sans focus:outline-none focus:border-red-500/50 text-white placeholder-tactical-muted/60 transition-colors"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-mono uppercase text-xs tracking-widest px-6 py-3 border border-red-500 shadow-glow-red hover:shadow-red-600/50 font-bold transition-all focus:outline-none group active:scale-95"
          >
            <span>KIRIM LAPORAN KE CC</span>
            <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
}
