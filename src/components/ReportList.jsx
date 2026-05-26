import React, { useState } from 'react';
import { getPolres } from '../utils/mockDb';
import { Search, ShieldAlert, ShieldCheck, MapPin, Eye, Calendar, User, ToggleLeft, ArrowUpDown } from 'lucide-react';

export default function ReportList({ reports, userRole, onUpdateStatus }) {
  const polresList = getPolres();
  const [search, setSearch] = useState('');
  const [selectedPolres, setSelectedPolres] = useState('semua');
  const [selectedStatus, setSelectedStatus] = useState('semua');
  const [sortByDate, setSortByDate] = useState('desc'); // 'desc' | 'asc'

  // Filter and Search Logic
  const filteredReports = reports.filter((report) => {
    const cleanSearch = search.toLowerCase().trim();
    const matchSearch =
      report.nama_pelapor.toLowerCase().includes(cleanSearch) ||
      report.no_mesin.toLowerCase().includes(cleanSearch) ||
      report.no_rangka.toLowerCase().includes(cleanSearch) ||
      report.alamat_tkp.toLowerCase().includes(cleanSearch);

    const matchPolres = selectedPolres === 'semua' || report.polres_id === parseInt(selectedPolres);
    const matchStatus = selectedStatus === 'semua' || report.status === selectedStatus;

    return matchSearch && matchPolres && matchStatus;
  });

  // Sort logic
  const sortedReports = [...filteredReports].sort((a, b) => {
    const dateA = new Date(a.created_at || a.tanggal_lapor).getTime();
    const dateB = new Date(b.created_at || b.tanggal_lapor).getTime();
    return sortByDate === 'desc' ? dateB - dateA : dateA - dateB;
  });

  const getPolresName = (polresId) => {
    const polres = polresList.find((p) => p.id === polresId);
    return polres ? polres.nama : `Polres ID: ${polresId}`;
  };

  const handleStatusToggle = (reportId, currentStatus) => {
    // Only Pimpinan / Resmob Polda is allowed to change status
    if (userRole !== 'pimpinan_polda') {
      alert("⚠️ Otoritas Ditolak: Hanya Pimpinan / Resmob Polda yang dapat memvalidasi perubahan status!");
      return;
    }
    const newStatus = currentStatus === 'DPB' ? 'Ditemukan' : 'DPB';
    onUpdateStatus(reportId, newStatus);
  };

  return (
    <div className="border border-tactical-border bg-tactical-panel/80 p-6 corner-markers">
      {/* Header and Filter Terminal */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col justify-between items-start md:flex-row md:items-center border-b border-tactical-border/60 pb-4">
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-white">
              DATABASE LAPORAN CURANMOR SE-SULTRA
            </h3>
            <p className="text-xs text-tactical-muted">Log Pencarian Aktif & Riwayat Temuan</p>
          </div>
          
          <div className="mt-3 md:mt-0 flex items-center space-x-2 font-mono text-xs">
            <span className="text-tactical-muted">Ditemukan:</span>
            <span className="text-white font-bold">{sortedReports.length} Baris Data</span>
          </div>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          {/* Search Input */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-tactical-muted">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari Pelapor, Rangka, Mesin..."
              className="w-full bg-tactical-bg border border-tactical-border py-2 pl-9 pr-3 text-xs focus:outline-none focus:border-red-500/50 text-white placeholder-tactical-muted/60 transition-colors"
            />
          </div>

          {/* Polres Filter */}
          <select
            value={selectedPolres}
            onChange={(e) => setSelectedPolres(e.target.value)}
            className="bg-tactical-bg border border-tactical-border p-2 text-xs text-white focus:outline-none focus:border-red-500/50"
          >
            <option value="semua">SEMUA POLRES / KODEL</option>
            {polresList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama.toUpperCase()}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-tactical-bg border border-tactical-border p-2 text-xs text-white focus:outline-none focus:border-red-500/50"
          >
            <option value="semua">SEMUA STATUS KASUS</option>
            <option value="DPB">DPB (DAFTAR PENCARIAN BARANG)</option>
            <option value="Ditemukan">KENDARAAN DITEMUKAN</option>
          </select>

          {/* Date Sorting */}
          <button
            onClick={() => setSortByDate(prev => prev === 'desc' ? 'asc' : 'desc')}
            className="flex items-center justify-between bg-tactical-bg border border-tactical-border p-2 text-xs text-white hover:bg-tactical-border/30 transition-colors"
          >
            <span className="font-mono uppercase text-tactical-muted">URUT TANGGAL:</span>
            <div className="flex items-center space-x-1 font-mono font-bold text-white">
              <span>{sortByDate === 'desc' ? 'TERBARU' : 'TERLAMA'}</span>
              <ArrowUpDown className="h-3 w-3 text-red-500" />
            </div>
          </button>
        </div>
      </div>

      {/* Database Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs min-w-[800px]">
          <thead>
            <tr className="border-b border-tactical-border text-tactical-muted text-[10px] uppercase tracking-wider">
              <th className="py-3 px-2">PELAPOR & KONTAK</th>
              <th className="py-3">TGL LAPOR</th>
              <th className="py-3">WILAYAH HUKUM</th>
              <th className="py-3">NOMOR IDENTITAS (RANGKA & MESIN)</th>
              <th className="py-3">DETAIL TKP & CIRI KHUSUS</th>
              <th className="py-3 text-center">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tactical-border/30">
            {sortedReports.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-tactical-muted font-mono">
                  TIDAK ADA DATA LAPORAN YANG COCOK
                </td>
              </tr>
            ) : (
              sortedReports.map((report) => {
                const isDPB = report.status === 'DPB';
                return (
                  <tr key={report.id} className="hover:bg-tactical-border/20 transition-colors">
                    {/* Pelapor & Kontak */}
                    <td className="py-4 px-2">
                      <div className="flex items-start space-x-2.5">
                        <div className="mt-0.5 p-1 bg-tactical-border/60 text-white rounded">
                          <User className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <div className="font-sans font-bold text-white text-sm">{report.nama_pelapor}</div>
                          <div className="text-[10px] text-tactical-muted">{report.no_hp_pelapor}</div>
                        </div>
                      </div>
                    </td>

                    {/* Tanggal Lapor */}
                    <td className="py-4 whitespace-nowrap text-tactical-text font-semibold">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="h-3.5 w-3.5 text-tactical-muted" />
                        <span>{report.tanggal_lapor}</span>
                      </div>
                    </td>

                    {/* Wilayah Hukum */}
                    <td className="py-4">
                      <div className="flex items-center space-x-1.5 font-sans">
                        <MapPin className="h-3.5 w-3.5 text-red-500" />
                        <span className="text-white font-bold">{getPolresName(report.polres_id)}</span>
                      </div>
                    </td>

                    {/* Rangka & Mesin */}
                    <td className="py-4 pr-4">
                      <div className="space-y-1 bg-black/30 border border-tactical-border/40 p-2 max-w-[260px]">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-tactical-muted font-normal">RANGKA:</span>
                          <span className="text-white font-bold tracking-widest">{report.no_rangka}</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-tactical-muted font-normal">MESIN:</span>
                          <span className="text-red-400 font-bold tracking-widest">{report.no_mesin}</span>
                        </div>
                      </div>
                    </td>

                    {/* TKP & Keterangan */}
                    <td className="py-4 max-w-xs pr-4">
                      <div className="space-y-1">
                        <p className="font-sans font-medium text-white text-xs leading-normal">
                          {report.alamat_tkp}
                        </p>
                        {report.keterangan && (
                          <p className="text-[10px] text-tactical-muted italic font-sans truncate" title={report.keterangan}>
                            Ciri: {report.keterangan}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Status with Toggle capability for Pimpinan */}
                    <td className="py-4 text-center">
                      <div className="flex flex-col items-center justify-center space-y-1.5">
                        <button
                          onClick={() => handleStatusToggle(report.id, report.status)}
                          disabled={userRole !== 'pimpinan_polda'}
                          className={`px-3 py-1 text-[10px] font-bold border rounded transition-all flex items-center space-x-1.5 ${
                            isDPB
                              ? 'text-red-500 bg-red-950/20 border-red-500/40 hover:bg-red-950/40 shadow-glow-red'
                              : 'text-green-500 bg-green-950/20 border-green-500/40 hover:bg-green-950/40 shadow-glow-green'
                          } ${userRole === 'pimpinan_polda' ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-not-allowed'}`}
                          title={userRole === 'pimpinan_polda' ? "Klik untuk ubah status laporan" : "Hanya Pimpinan Polda yang bisa mengubah status"}
                        >
                          {isDPB ? (
                            <>
                              <ShieldAlert className="h-3 w-3" />
                              <span>DPB (HILANG)</span>
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="h-3 w-3" />
                              <span>DITEMUKAN</span>
                            </>
                          )}
                        </button>
                        
                        {userRole === 'pimpinan_polda' && (
                          <span className="text-[8px] text-tactical-muted uppercase font-sans font-bold flex items-center space-x-0.5 opacity-60 hover:opacity-100 transition-opacity">
                            <ToggleLeft className="h-2.5 w-2.5" />
                            <span>KLIK UBAH STATUS</span>
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
