import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { getReports, getAnalytics, getAnalyticsByPolres, addReport, updateReportStatus, getPolres } from './utils/mockDb';
import RealtimeAlert from './components/RealtimeAlert';
import LPDocumentModal from './components/LPDocumentModal';
import MonthYearPicker from './components/MonthYearPicker';
import TacticalRadar from './components/TacticalRadar';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';

const Icons = {
  Dashboard: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>,
  Form: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" /></svg>,
  Alert: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
  Target: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
  Trending: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>,
  Check: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
  Logout: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>,
  List: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>,
  
  // Custom SVG Assets matching Polda Sultra Krimum Flyer
  Shield: ({ className, size = 120 }) => (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer Shield Border (Emas) */}
      <path d="M100 15 L175 45 C175 125, 140 165, 100 185 C60 165, 25 125, 25 45 Z" fill="#0D1B2A" stroke="#FFB700" strokeWidth="6" strokeLinejoin="round"/>
      {/* Inner Shield (Silver) */}
      <path d="M100 25 L163 51 C163 118, 134 153, 100 171 C66 153, 37 118, 37 51 Z" fill="#050a10" stroke="#C0C0C0" strokeWidth="2.5"/>
      
      {/* Concentric Radar Grid inside shield (Biru Elektrik) */}
      <circle cx="100" cy="115" r="45" stroke="#007BFF" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.35"/>
      <circle cx="100" cy="115" r="30" stroke="#007BFF" strokeWidth="1.5" opacity="0.25"/>
      <line x1="100" y1="70" x2="100" y2="160" stroke="#007BFF" strokeWidth="1" opacity="0.25"/>
      <line x1="55" y1="115" x2="145" y2="115" stroke="#007BFF" strokeWidth="1" opacity="0.25"/>

      {/* Three Stars at the top (Emas) */}
      <polygon points="100,32 103,40 111,40 105,45 107,53 100,48 93,53 95,45 89,40 97,40" fill="#FFB700" />
      <polygon points="75,37 77,43 84,43 79,47 81,54 75,50 69,54 71,47 66,43 73,43" fill="#FFB700" opacity="0.8"/>
      <polygon points="125,37 127,43 134,43 129,47 131,54 125,50 119,54 121,47 116,43 123,43" fill="#FFB700" opacity="0.8"/>

      {/* Bhayangkara Wings/Emblem silhouette */}
      <path d="M60 75 Q100 80 140 75 Q100 95 60 75 Z" fill="#FFB700" opacity="0.85"/>
      <circle cx="100" cy="85" r="8" fill="#FFB700"/>

      {/* White Car Profile */}
      <path d="M72 135 L75 122 Q78 116 88 115 L112 115 Q122 116 125 122 L128 135 Q133 137 133 143 L129 143 L127 151 Q127 154 124 154 L120 154 Q117 154 117 151 L117 146 L83 146 L83 151 Q83 154 80 154 L76 154 Q73 154 73 151 L71 143 L67 143 Q67 137 72 135 Z" fill="#FFFFFF" stroke="#C0C0C0" strokeWidth="2"/>
      {/* Car Windshield & Headlights */}
      <path d="M80 123 L120 123 L116 129 L84 129 Z" fill="#1e293b"/>
      <circle cx="78" cy="138" r="4.5" fill="#FFB700"/>
      <circle cx="122" cy="138" r="4.5" fill="#FFB700"/>

      {/* Magnifying Glass overlay (Kaca Pembesar) */}
      <circle cx="128" cy="140" r="14" stroke="#FFB700" strokeWidth="4" fill="none"/>
      <line x1="138" y1="150" x2="152" y2="164" stroke="#FFB700" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  ),

  AppIcon: ({ className, size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Shield with electric blue border */}
      <path d="M50 10 L85 25 C85 65, 68 85, 50 95 C32 85, 15 65, 15 25 Z" fill="#0D1B2A" stroke="#007BFF" strokeWidth="4.5" strokeLinejoin="round"/>
      <path d="M50 16 L78 28 C78 60, 64 78, 50 87 C36 78, 22 60, 22 28 Z" fill="#050a10" stroke="#C0C0C0" strokeWidth="1.5"/>
      
      {/* Radar concentric line */}
      <circle cx="50" cy="50" r="22" stroke="#007BFF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6"/>

      {/* Stylized P Letter */}
      <text x="35" y="61" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="sans-serif">P</text>

      {/* Golden Magnifying Glass */}
      <circle cx="62" cy="62" r="8" stroke="#FFB700" strokeWidth="3" fill="none"/>
      <line x1="68" y1="68" x2="78" y2="78" stroke="#FFB700" strokeWidth="3.5" strokeLinecap="round"/>
    </svg>
  )
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0d1527] border border-[#1e293b] p-4 rounded-xl shadow-xl">
        <p className="text-[#94a3b8] font-bold mb-3 border-b border-[#1e293b] pb-2 uppercase tracking-wider text-xs">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center justify-between gap-6 mb-1">
            <span className="text-xs font-semibold" style={{ color: entry.color }}>
              {entry.name}
            </span>
            <span className="text-sm font-black text-white">{entry.value} Unit</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const DashboardPoldaView = ({ filter, setFilter, analytics, onNavigateToTracking }) => {
  const [selectedPolres, setSelectedPolres] = useState('semua');
  const [isUpdating, setIsUpdating] = useState(false);
  const polresList = getPolres();

  const handleFilter = (f) => {
    setIsUpdating(true);
    setFilter(f);
    setTimeout(() => setIsUpdating(false), 500);
  };

  const handlePolresChange = (e) => {
    setIsUpdating(true);
    setSelectedPolres(e.target.value);
    setTimeout(() => setIsUpdating(false), 500);
  };

  const handleRadarPolresClick = (polresId) => {
    if (onNavigateToTracking) {
      onNavigateToTracking(polresId);
    }
  };

  // Filter reports according to selected Polres
  const displayReports = selectedPolres === 'semua'
    ? analytics.filteredReports
    : analytics.filteredReports.filter(r => r.polres_id === parseInt(selectedPolres));

  const totalLaporan = displayReports.length;
  const totalDitemukan = displayReports.filter(r => r.status === 'Selesai').length;
  const clearanceRateGlobal = totalLaporan > 0 ? Math.round((totalDitemukan / totalLaporan) * 100) : 0;

  // Convert leaderboard to dataWilayah format
  const dataWilayah = analytics.leaderboard
    .filter(p => selectedPolres === 'semua' || p.id === parseInt(selectedPolres))
    .map(p => ({
      id: p.id,
      kota: p.nama,
      laporan: selectedPolres === 'semua' ? p.count : totalLaporan,
      ditemukan: selectedPolres === 'semua' ? p.ditemukan : totalDitemukan
    }));

  // Generate trendData from displayReports
  const trendDataMap = {};
  displayReports.forEach(r => {
    const dateKey = r.tanggal_lapor; // "YYYY-MM-DD"
    if (!trendDataMap[dateKey]) {
      trendDataMap[dateKey] = { date: dateKey, laporan: 0, ditemukan: 0 };
    }
    trendDataMap[dateKey].laporan += 1;
    if (r.status === 'Selesai') {
      trendDataMap[dateKey].ditemukan += 1;
    }
  });

  let sortedData = Object.values(trendDataMap).sort((a, b) => a.date.localeCompare(b.date));

  let trendData = sortedData.map(item => {
    const d = new Date(item.date);
    const dateStr = `${d.getDate().toString().padStart(2, '0')} ${d.toLocaleString('id-ID', { month: 'short' })}`;
    return {
      name: dateStr,
      laporan: item.laporan,
      ditemukan: item.ditemukan
    };
  });

  if (trendData.length === 0) {
    trendData = [];
  }

  return (
    <div className={`space-y-6 transition-all duration-500 ${isUpdating ? 'opacity-50 scale-[0.99]' : 'opacity-100 scale-100'}`}>

      {/* Header & Filter - Dark Tactical Background */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-[#0d1527]/85 border border-[#1e293b] p-6 rounded-2xl shadow-lg backdrop-blur-md corner-markers corner-gold relative z-30">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
            DASHBOARD <span className="text-[#FFB700] glow-text-gold">POLDA</span>
          </h2>
          <p className="text-tactical-muted text-sm font-medium mt-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#007BFF] animate-pulse"></span>
            Live Monitoring Ditreskrimum Polda Sultra — PATRON
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Polres Dropdown Filter */}
          <div className="relative flex items-center">
            <select
              value={selectedPolres}
              onChange={handlePolresChange}
              className="px-4 py-2.5 text-xs font-bold bg-[#050a10] border border-[#1e293b] rounded-xl text-white outline-none hover:bg-slate-800 transition-all cursor-pointer font-sans uppercase tracking-wider"
            >
              <option value="semua">SEMUA POLRES (WILAYAH POLDA)</option>
              {polresList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center bg-[#050a10] p-1.5 rounded-xl border border-[#1e293b] gap-1">
            {[{ id: 'hari_ini', label: 'HARI INI' }, { id: 'minggu_ini', label: 'MINGGU INI' }].map((f) => (
              <button
                key={f.id} onClick={() => handleFilter(f.id)}
                className={`px-5 py-2 text-xs font-bold tracking-widest rounded-lg transition-all duration-300 ${filter === f.id ? 'bg-[#007BFF] text-white shadow-md shadow-[#007BFF]/25' : 'text-tactical-muted hover:text-white hover:bg-white/5'
                  }`}
              >
                {f.label}
              </button>
            ))}
            <MonthYearPicker filter={filter} onChange={handleFilter} />
          </div>
        </div>
      </div>

      {/* KPI Cards - Clean Dark Tactical Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#007BFF]/25 shadow-lg relative overflow-hidden group hover:border-[#007BFF]/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity text-[#007BFF]">
            <Icons.Alert />
          </div>
          <p className="text-[#94a3b8] text-xs font-bold tracking-widest uppercase mb-2">Total Laporan Masuk</p>
          <h3 className="text-5xl font-black text-white">{totalLaporan}<span className="text-xl text-[#007BFF] ml-2">Unit</span></h3>
          <p className="text-tactical-muted text-xs font-semibold mt-3">Daftar Pencarian Barang (DPB)</p>
        </div>

        <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#FFB700]/25 shadow-lg relative overflow-hidden group hover:border-[#FFB700]/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity text-[#FFB700]">
            <Icons.Target />
          </div>
          <p className="text-[#94a3b8] text-xs font-bold tracking-widest uppercase mb-2">Berhasil Diamankan</p>
          <h3 className="text-5xl font-black text-white">{totalDitemukan}<span className="text-xl text-[#FFB700] ml-2">Unit</span></h3>
          <p className="text-tactical-muted text-xs font-semibold mt-3">Telah berhasil ditemukan kembali</p>
        </div>

        <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#E10600]/25 shadow-lg relative overflow-hidden group hover:border-[#E10600]/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity text-[#E10600]">
            <Icons.Trending />
          </div>
          <p className="text-[#94a3b8] text-xs font-bold tracking-widest uppercase mb-2">Clearance Rate (Penyelesaian)</p>
          <h3 className="text-5xl font-black text-white">{clearanceRateGlobal}<span className="text-3xl text-[#E10600] ml-1">%</span></h3>
          <p className="text-tactical-muted text-xs font-semibold mt-3">Tingkat efektivitas penyelesaian kasus</p>
        </div>
      </div>

      {/* Row 1: Area GRAFIK FLUKTUASI & RADAR TAKTIS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Grafik Area (Fluktuasi) */}
        <div className="lg:col-span-2 bg-[#0d1527]/85 p-6 rounded-2xl border border-[#1e293b] shadow-lg flex flex-col justify-between">
          <h3 className="text-white font-bold tracking-wide mb-6 flex items-center gap-2">
            <Icons.Trending className="text-[#007BFF]" /> GRAFIK FLUKTUASI KRIMINALITAS RANMOR
          </h3>
          <div className="w-full h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLaporanLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007BFF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#007BFF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorDitemukanLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFB700" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FFB700" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }} />
                <Area type="monotone" dataKey="laporan" name="Laporan Masuk" stroke="#007BFF" strokeWidth={3} fill="url(#colorLaporanLight)" activeDot={{ r: 8, fill: '#007BFF', stroke: '#fff', strokeWidth: 2 }} />
                <Area type="monotone" dataKey="ditemukan" name="Berhasil Diamankan" stroke="#FFB700" strokeWidth={3} fill="url(#colorDitemukanLight)" activeDot={{ r: 8, fill: '#FFB700', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Intelligence Radar Tracker */}
        <div className="lg:col-span-1">
          <TacticalRadar reports={displayReports} onPolresClick={handleRadarPolresClick} />
        </div>

      </div>

      {/* Row 2: HOTSPOT ZONA RAWAN & LEADERBOARD KINERJA POLRES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Grafik Bar (Komparasi Rawan) */}
        <div className="lg:col-span-1 bg-[#0d1527]/85 p-6 rounded-2xl border border-[#1e293b] shadow-lg flex flex-col justify-between">
          <h3 className="text-white font-bold tracking-wide mb-6">ZONA RAWAN RANMOR (LP VS AMAN)</h3>
          <div className="w-full h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataWilayah} layout="vertical" margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="kota" type="category" stroke="#94a3b8" tick={{ fill: '#f1f5f9', fontSize: 11, fontWeight: '600' }} axisLine={false} tickLine={false} width={90} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: '#1e293b' }} />
                <Bar dataKey="laporan" name="Laporan" fill="#007BFF" radius={[0, 4, 4, 0]} barSize={12} />
                <Bar dataKey="ditemukan" name="Aman" fill="#FFB700" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabel Leaderboard Realtime Kinerja */}
        <div className="lg:col-span-2 bg-[#0d1527]/85 rounded-2xl border border-[#1e293b] shadow-lg overflow-hidden flex flex-col justify-between">
          <div className="p-5 border-b border-[#1e293b] flex justify-between items-center bg-[#050a10]/60">
            <h3 className="text-white font-bold tracking-wide">LEADERBOARD KINERJA PENYELESAIAN POLRES</h3>
            <span className="px-3 py-1 bg-[#007BFF]/10 text-[#007BFF] text-xs font-bold rounded-full border border-[#007BFF]/30 animate-pulse">Live Sync Active</span>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead>
                <tr className="text-tactical-muted text-xs uppercase tracking-widest border-b border-[#1e293b] bg-[#050a10]/30">
                  <th className="px-6 py-4 font-semibold">Wilayah Hukum</th>
                  <th className="px-6 py-4 font-semibold text-center">LP Masuk</th>
                  <th className="px-6 py-4 font-semibold text-center">Diamankan</th>
                  <th className="px-6 py-4 font-semibold text-right">Clearance Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e293b]">
                {dataWilayah.map((row, index) => {
                  const percent = row.laporan > 0 ? Math.round((row.ditemukan / row.laporan) * 100) : 0;
                  return (
                    <tr key={row.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black ${index === 0 ? 'bg-[#FFB700] text-[#050a10] shadow-md shadow-[#FFB700]/20' : 'bg-[#050a10] text-[#94a3b8]'}`}>
                            #{index + 1}
                          </span>
                          <span className="font-bold text-white">{row.kota}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-mono font-bold text-[#007BFF]">{row.laporan}</td>
                      <td className="px-6 py-4 text-center font-mono font-bold text-[#FFB700]">{row.ditemukan}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-sm font-black text-white">{percent}%</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};

const DashboardPolresView = ({ filter, setFilter, user, onNavigateToTracking }) => {
  const analytics = getAnalyticsByPolres(filter, user.polres_id);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleFilter = (f) => {
    setIsUpdating(true);
    setFilter(f);
    setTimeout(() => setIsUpdating(false), 500);
  };

  const handleRadarPolresClick = (polresId) => {
    if (onNavigateToTracking) {
      onNavigateToTracking(polresId);
    }
  };

  // Generate trendData from filteredReports
  const trendDataMap = {};
  analytics.filteredReports.forEach(r => {
    const dateKey = r.tanggal_lapor; // "YYYY-MM-DD"
    if (!trendDataMap[dateKey]) {
      trendDataMap[dateKey] = { date: dateKey, laporan: 0, ditemukan: 0 };
    }
    trendDataMap[dateKey].laporan += 1;
    if (r.status === 'Selesai') {
      trendDataMap[dateKey].ditemukan += 1;
    }
  });

  let sortedData = Object.values(trendDataMap).sort((a, b) => a.date.localeCompare(b.date));

  let trendData = sortedData.map(item => {
    const d = new Date(item.date);
    const dateStr = `${d.getDate().toString().padStart(2, '0')} ${d.toLocaleString('id-ID', { month: 'short' })}`;
    return {
      name: dateStr,
      laporan: item.laporan,
      ditemukan: item.ditemukan
    };
  });

  if (trendData.length === 0) {
    trendData = [];
  }

  return (
    <div className={`space-y-6 transition-all duration-500 ${isUpdating ? 'opacity-50 scale-[0.99]' : 'opacity-100 scale-100'}`}>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-[#0d1527]/85 border border-[#1e293b] p-6 rounded-2xl shadow-lg backdrop-blur-md corner-markers corner-blue relative z-30">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">
            DASHBOARD <span className="text-[#007BFF] glow-text-blue">POLRES</span>
          </h2>
          <p className="text-tactical-muted text-sm font-medium mt-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFB700] animate-pulse"></span>
            Statistik Wilayah Hukum {user.polres?.nama || 'Wilayah Anda'} — PATRON
          </p>
        </div>
        <div className="flex flex-wrap items-center bg-[#050a10] p-1.5 rounded-xl border border-[#1e293b] gap-1">
          {[{ id: 'hari_ini', label: 'HARI INI' }, { id: 'minggu_ini', label: 'MINGGU INI' }].map((f) => (
            <button
              key={f.id} onClick={() => handleFilter(f.id)}
              className={`px-5 py-2 text-xs font-bold tracking-widest rounded-lg transition-all duration-300 ${filter === f.id ? 'bg-[#007BFF] text-white shadow-md shadow-[#007BFF]/25' : 'text-tactical-muted hover:text-white hover:bg-white/5'
                }`}
            >
              {f.label}
            </button>
          ))}
          <MonthYearPicker filter={filter} onChange={handleFilter} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#007BFF]/25 shadow-lg relative overflow-hidden group hover:border-[#007BFF]/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity text-[#007BFF]">
            <Icons.Alert />
          </div>
          <p className="text-[#94a3b8] text-xs font-bold tracking-widest uppercase mb-2">Total Laporan Masuk</p>
          <h3 className="text-5xl font-black text-white">{analytics.totalLaporan}<span className="text-xl text-[#007BFF] ml-2">Unit</span></h3>
          <p className="text-tactical-muted text-xs font-semibold mt-3">Laporan di Wilayah Anda</p>
        </div>

        <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#FFB700]/25 shadow-lg relative overflow-hidden group hover:border-[#FFB700]/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity text-[#FFB700]">
            <Icons.Target />
          </div>
          <p className="text-[#94a3b8] text-xs font-bold tracking-widest uppercase mb-2">Berhasil Diamankan</p>
          <h3 className="text-5xl font-black text-white">{analytics.totalDitemukan}<span className="text-xl text-[#FFB700] ml-2">Unit</span></h3>
          <p className="text-tactical-muted text-xs font-semibold mt-3">Telah dikembalikan</p>
        </div>

        <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#E10600]/25 shadow-lg relative overflow-hidden group hover:border-[#E10600]/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity text-[#E10600]">
            <Icons.Trending />
          </div>
          <p className="text-[#94a3b8] text-xs font-bold tracking-widest uppercase mb-2">Clearance Rate (Penyelesaian)</p>
          <h3 className="text-5xl font-black text-white">{analytics.clearanceRate}<span className="text-3xl text-[#E10600] ml-1">%</span></h3>
          <p className="text-tactical-muted text-xs font-semibold mt-3">Kinerja Operasional Polres</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Local Area Chart */}
        <div className="lg:col-span-2 bg-[#0d1527]/85 p-6 rounded-2xl border border-[#1e293b] shadow-lg flex flex-col justify-between">
          <h3 className="text-white font-bold tracking-wide mb-6 flex items-center gap-2">
            <Icons.Trending className="text-[#007BFF]" /> GRAFIK FLUKTUASI KRIMINALITAS LOKAL
          </h3>
          <div className="w-full h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLaporanLight2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007BFF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#007BFF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorDitemukanLight2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFB700" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FFB700" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }} />
                <Area type="monotone" dataKey="laporan" name="Laporan Masuk" stroke="#007BFF" strokeWidth={3} fill="url(#colorLaporanLight2)" activeDot={{ r: 8, fill: '#007BFF', stroke: '#fff', strokeWidth: 2 }} />
                <Area type="monotone" dataKey="ditemukan" name="Berhasil Diamankan" stroke="#FFB700" strokeWidth={3} fill="url(#colorDitemukanLight2)" activeDot={{ r: 8, fill: '#FFB700', stroke: '#fff', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Localized Tactical Scanner radar */}
        <div className="lg:col-span-1">
          <TacticalRadar reports={analytics.filteredReports} onPolresClick={handleRadarPolresClick} />
        </div>

      </div>
    </div>
  );
};

const FormEntryView = ({ user, onLocalReportAdded }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({ nama: '', hp: '', lokasi: '', mesin: '', rangka: '', ket: '', foto: null });

  const broadcastChannel = React.useMemo(() => new BroadcastChannel('patron_sultra_realtime'), []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, foto: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      try {
        const newReport = addReport({
          nama_pelapor: formData.nama,
          no_hp_pelapor: formData.hp,
          tanggal_lapor: new Date().toISOString().split('T')[0],
          alamat_tkp: formData.lokasi,
          no_mesin: formData.mesin,
          no_rangka: formData.rangka,
          keterangan: formData.ket,
          foto: formData.foto
        }, user.polres_id);

        broadcastChannel.postMessage({ type: 'NEW_REPORT', payload: newReport });

        if (onLocalReportAdded) onLocalReportAdded();

        setIsSubmitting(false);
        setShowSuccess(true);
        setFormData({ nama: '', hp: '', lokasi: '', mesin: '', rangka: '', ket: '', foto: null });
        setTimeout(() => setShowSuccess(false), 4000);
      } catch (err) {
        setIsSubmitting(false);
        setErrorMsg(err.message);
      }
    }, 1000); // Simulate network delay
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">

      <div className="mb-8">
        <h2 className="text-3xl font-black text-white tracking-tight">DATA <span className="text-[#007BFF] glow-text-blue">ENTRY</span></h2>
        <p className="text-tactical-muted text-sm mt-1">Sistem Input Laporan Kehilangan Ranmor — Penyelidikan Tuntas.</p>
      </div>

      {showSuccess && (
        <div className="mb-6 bg-emerald-950/40 border border-emerald-900/60 p-4 rounded-xl flex items-center gap-4 animate-in fade-in shadow-sm">
          <div className="text-emerald-400 bg-emerald-950 p-2 rounded-full"><Icons.Check /></div>
          <div>
            <h4 className="text-emerald-300 font-bold tracking-wide">Data Terkirim ke Pusat</h4>
            <p className="text-emerald-400/80 text-sm">Kendaraan resmi masuk Daftar Pencarian Barang (DPB) PATRON.</p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 bg-red-950/40 border border-red-900/60 p-4 rounded-xl flex items-center gap-4 animate-in fade-in shadow-sm">
          <div className="text-red-400 bg-red-950 p-2 rounded-full"><Icons.Alert /></div>
          <div>
            <h4 className="text-red-300 font-bold tracking-wide">Gagal Mengirim Data</h4>
            <p className="text-red-400/80 text-sm">{errorMsg}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-[#0d1527]/85 rounded-2xl border border-[#1e293b] shadow-xl p-8 backdrop-blur-md corner-markers corner-blue">

        {/* Auto Tagging Box - Dark Tactical Mode */}
        <div className="bg-[#050a10]/80 border border-[#1e293b] rounded-xl p-5 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#007BFF]/10 flex items-center justify-center border border-[#007BFF]/30">
              <Icons.Target className="text-[#007BFF]" />
            </div>
            <div>
              <p className="text-[10px] font-black text-tactical-muted uppercase tracking-widest mb-1">Terdeteksi Login Sebagai:</p>
              <h4 className="text-[#FFB700] font-black text-lg tracking-wide">{user.polres?.nama || "PIMPINAN POLDA"}</h4>
            </div>
          </div>
          <div className="hidden md:flex px-4 py-2 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 rounded-lg text-xs font-bold tracking-widest items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            KONEKSI AMAN POLRI
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest">Nama Pelapor</label>
            <input required type="text" value={formData.nama} onChange={e => setFormData({ ...formData, nama: e.target.value })}
              className="w-full bg-[#050a10] border border-[#1e293b] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] transition-all font-medium placeholder-[#64748b]" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest">Nomor HP</label>
            <input required type="tel" value={formData.hp} onChange={e => setFormData({ ...formData, hp: e.target.value })}
              className="w-full bg-[#050a10] border border-[#1e293b] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] transition-all font-mono placeholder-[#64748b]" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest">Detail Lokasi TKP (Jalan/Kelurahan)</label>
            <input required type="text" value={formData.lokasi} onChange={e => setFormData({ ...formData, lokasi: e.target.value })} placeholder="Contoh: Jl. MT Haryono Depan Pasar..."
              className="w-full bg-[#050a10] border border-[#1e293b] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] transition-all font-medium placeholder-[#64748b]" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">Nomor Mesin <span className="text-[#FFB700]">*</span></label>
            <input required type="text" value={formData.mesin} onChange={e => setFormData({ ...formData, mesin: e.target.value })}
              className="w-full bg-[#050a10] border border-[#1e293b] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] transition-all font-mono font-black uppercase tracking-[0.2em]" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-widest">Nomor Rangka <span className="text-[#FFB700]">*</span></label>
            <input required type="text" value={formData.rangka} onChange={e => setFormData({ ...formData, rangka: e.target.value })}
              className="w-full bg-[#050a10] border border-[#1e293b] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] transition-all font-mono font-black uppercase tracking-[0.2em]" />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest">Ciri Khusus / Keterangan</label>
            <textarea value={formData.ket} onChange={e => setFormData({ ...formData, ket: e.target.value })} rows="3"
              className="w-full bg-[#050a10] border border-[#1e293b] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] transition-all resize-none font-medium placeholder-[#64748b]"></textarea>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest">Unggah Foto Kendaraan (Opsional)</label>
            <div className="w-full border-2 border-dashed border-[#1e293b] rounded-xl p-6 text-center hover:bg-white/5 transition-colors">
              <input type="file" accept="image/*" onChange={handleFileChange} className="text-sm text-tactical-muted file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#007BFF]/10 file:text-[#007BFF] hover:file:bg-[#007BFF]/20 cursor-pointer" />
              {formData.foto && <img src={formData.foto} alt="Preview" className="mt-4 max-h-32 mx-auto rounded-lg shadow-sm border border-[#1e293b]" />}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1e293b] flex justify-end">
          <button type="submit" disabled={isSubmitting || user.role === 'pimpinan_polda'}
            className={`px-8 py-4 rounded-xl font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${isSubmitting || user.role === 'pimpinan_polda' ? 'bg-[#050a10] text-[#64748b] cursor-not-allowed border border-[#1e293b]' : 'bg-[#007BFF] hover:bg-[#0056b3] text-white shadow-lg shadow-[#007BFF]/30 hover:shadow-[#007BFF]/50 hover:-translate-y-0.5'
              }`}
          >
            {isSubmitting ? 'MENGIRIM DATA...' : <><Icons.AppIcon size={20} /> KIRIM KE RESMOB SULTRA</>}
          </button>
        </div>
      </form>
    </div>
  );
};

const ReportTrackingView = ({ user, reports, onUpdateStatus, onTerbitkanLP, initialFilterTab = 'semua' }) => {
  const polresList = getPolres();
  const [searchRangka, setSearchRangka] = useState('');
  const [activeFilterTab, setActiveFilterTab] = useState(initialFilterTab);

  useEffect(() => {
    setActiveFilterTab(initialFilterTab);
  }, [initialFilterTab]);

  const pendingCount = user.role === 'pimpinan_polda'
    ? reports.filter(r => r.status === 'Verifikasi').length
    : reports.filter(r => r.polres_id === user.polres_id && r.status === 'Verifikasi').length;

  // Filter reports according to selected Polres and active tab
  const displayReports = reports.filter(r => {
    // 1. Role boundary
    if (user.role === 'admin_polres' && r.polres_id !== user.polres_id) return false;
    
    // 2. Search query by chassis
    if (searchRangka && !r.no_rangka.toLowerCase().includes(searchRangka.toLowerCase())) return false;
    
    // 3. Tab filter
    if (activeFilterTab === 'verifikasi') {
      return r.status === 'Verifikasi';
    }
    if (typeof activeFilterTab === 'number') {
      return r.polres_id === activeFilterTab;
    }
    return true;
  });

  const getPolresName = (id) => {
    const p = polresList.find(x => x.id === id);
    return p ? p.nama : 'Unknown';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#0d1527]/85 p-6 rounded-2xl border border-[#1e293b] shadow-lg backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">REPORT <span className="text-[#007BFF] glow-text-blue">TRACKING</span></h2>
          <p className="text-tactical-muted text-sm font-medium mt-1">
            Riwayat dan Progres Laporan {user.role === 'admin_polres' ? 'Wilayah Anda' : 'Seluruh Polda Sultra'}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Cari Nomor Rangka..."
            value={searchRangka}
            onChange={(e) => setSearchRangka(e.target.value)}
            className="px-4 py-2 border border-[#1e293b] bg-[#050a10] text-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#007BFF] font-mono w-full sm:w-64 placeholder-[#64748b]"
          />
          <div className="px-4 py-2 bg-[#050a10] rounded-xl border border-[#1e293b] text-sm font-bold text-tactical-muted flex items-center justify-center">
            Total: <span className="text-[#007BFF] ml-1">{displayReports.length}</span> Laporan
          </div>
        </div>
      </div>

      {/* Pill Tab Filters per Polres & Verification */}
      <div className="flex flex-wrap items-center gap-2 bg-[#050a10]/50 p-2.5 rounded-2xl border border-[#1e293b] select-none mb-4">
        <button
          onClick={() => setActiveFilterTab('semua')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
            activeFilterTab === 'semua'
              ? 'bg-[#007BFF] text-white shadow-lg shadow-[#007BFF]/25 border-l-2 border-white'
              : 'text-tactical-muted hover:text-white hover:bg-white/5'
          }`}
        >
          SEMUA BARANG BUKTI ({user.role === 'pimpinan_polda' ? reports.length : reports.filter(r => r.polres_id === user.polres_id).length})
        </button>

        {user.role === 'pimpinan_polda' && pendingCount > 0 && (
          <button
            onClick={() => setActiveFilterTab('verifikasi')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 flex items-center gap-1.5 ${
              activeFilterTab === 'verifikasi'
                ? 'bg-[#FFB700] text-[#050a10] shadow-lg shadow-[#FFB700]/25'
                : 'text-[#FFB700] border border-[#FFB700]/30 hover:bg-[#FFB700]/10 animate-pulse'
            }`}
          >
            ⚠️ BUTUH VERIFIKASI ({pendingCount})
          </button>
        )}

        {/* Vertical divider line if we render Polres tabs */}
        {user.role === 'pimpinan_polda' && <div className="h-6 w-[1px] bg-[#1e293b] mx-1 hidden sm:block" />}

        {/* If Polda, render quick-filter buttons for each Polres */}
        {user.role === 'pimpinan_polda' && polresList.map((p) => {
          const count = reports.filter(r => r.polres_id === p.id).length;
          return (
            <button
              key={p.id}
              onClick={() => setActiveFilterTab(p.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                activeFilterTab === p.id
                  ? 'bg-slate-800 border border-[#007BFF]/30 text-white shadow-md'
                  : 'text-tactical-muted hover:text-white hover:bg-white/5'
              }`}
            >
              {p.kode_wilayah} ({count})
            </button>
          );
        })}
      </div>

      <div className="bg-[#0d1527]/85 rounded-2xl border border-[#1e293b] shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#050a10]/50 text-tactical-muted font-bold uppercase tracking-wider text-xs border-b border-[#1e293b]">
                <th className="px-6 py-4">Foto</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Pelapor</th>
                <th className="px-6 py-4">No. Mesin</th>
                <th className="px-6 py-4">No. Rangka</th>
                <th className="px-6 py-4">Wilayah</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e293b]">
              {displayReports.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-tactical-muted font-medium bg-[#0d1527]/30">Belum ada data laporan.</td>
                </tr>
              ) : (
                displayReports.map(report => (
                  <tr key={report.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      {report.foto ? (
                        <img src={report.foto} alt="Kendaraan" className="w-12 h-12 object-cover rounded-md border border-[#1e293b] shadow-sm" />
                      ) : (
                        <div className="w-12 h-12 bg-[#050a10] rounded-md border border-[#1e293b] flex items-center justify-center text-[10px] text-tactical-muted font-bold">NO PIC</div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-mono text-tactical-muted text-xs">{report.tanggal_lapor}</td>
                    <td className="px-6 py-4 font-bold text-white">{report.nama_pelapor}</td>
                    <td className="px-6 py-4 font-mono text-xs font-bold text-slate-300">{report.no_mesin}</td>
                    <td className="px-6 py-4 font-mono text-xs font-bold text-slate-300">{report.no_rangka}</td>
                    <td className="px-6 py-4 font-semibold text-tactical-muted">{getPolresName(report.polres_id)}</td>
                    <td className="px-6 py-4 text-center">
                       <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-widest ${
                         report.status === 'Proses' 
                           ? 'bg-red-950/50 text-red-400 border border-red-900/50' 
                           : report.status === 'Verifikasi'
                           ? 'bg-amber-950/50 text-[#FFB700] border border-[#FFB700]/30 animate-pulse'
                           : 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/50'
                         }`}>
                         {report.status === 'Proses' ? 'DPB' : report.status === 'Verifikasi' ? 'VERIFIKASI' : 'SELESAI'}
                       </span>
                     </td>
                     <td className="px-6 py-4 text-center">
                       {user.role === 'pimpinan_polda' ? (
                         report.status === 'Verifikasi' ? (
                           <button
                             onClick={() => onUpdateStatus(report.id, 'Selesai')}
                             className="px-3 py-1.5 bg-[#FFB700] hover:bg-[#FFC72C] text-[#050a10] rounded-lg text-xs font-black transition-colors shadow-md shadow-[#FFB700]/20 cursor-pointer"
                           >
                             Verifikasi & Selesaikan
                           </button>
                         ) : report.status === 'Proses' ? (
                           <button
                             onClick={() => onUpdateStatus(report.id, 'Selesai')}
                             className="px-3 py-1.5 bg-[#050a10] hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors border border-[#1e293b] shadow-sm hover:shadow cursor-pointer"
                           >
                             Selesaikan Kasus
                           </button>
                         ) : (
                           <div className="flex flex-col items-center">
                             <button
                               onClick={() => onTerbitkanLP(report)}
                               className="px-3 py-1.5 bg-slate-900 border border-[#FFB700] text-[#FFB700] hover:bg-[#FFB700] hover:text-[#050a10] rounded-lg text-xs font-black transition-all shadow-md shadow-[#FFB700]/10 cursor-pointer flex items-center gap-1"
                             >
                               📄 Terbitkan LP
                             </button>
                             <button
                               onClick={() => onUpdateStatus(report.id, 'Proses')}
                               className="mt-1.5 text-[10px] font-bold text-red-400 hover:text-red-300 hover:underline cursor-pointer bg-transparent border-none outline-none"
                             >
                               Aktifkan Kembali Kasus (DPB)
                             </button>
                           </div>
                         )
                       ) : (
                         report.status === 'Proses' ? (
                           <button
                             onClick={() => onUpdateStatus(report.id, 'Verifikasi')}
                             className="px-3 py-1.5 bg-[#007BFF] hover:bg-[#0056b3] text-white rounded-lg text-xs font-bold transition-colors shadow-md shadow-[#007BFF]/20 cursor-pointer"
                           >
                             Laporkan Ditemukan
                           </button>
                         ) : report.status === 'Verifikasi' ? (
                           <span className="text-[10px] font-black text-[#FFB700] uppercase tracking-wider animate-pulse">Menunggu Verifikasi</span>
                         ) : (
                           <button
                             onClick={() => onTerbitkanLP(report)}
                             className="px-3 py-1.5 bg-slate-900 border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-[#050a10] rounded-lg text-xs font-black transition-all cursor-pointer flex items-center gap-1 mx-auto"
                           >
                             📄 Lihat LP
                           </button>
                         )
                       )}
                     </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function MainAppContent() {
  const { user, login, logout, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filter, setFilter] = useState('bulan_ini');
  const [activeDocumentReport, setActiveDocumentReport] = useState(null);
  const [trackingFilterTab, setTrackingFilterTab] = useState('semua');

  // Login states
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(null);

  const [reports, setReports] = useState([]);

  const globalPendingCount = reports.filter(r => r.status === 'Verifikasi').length;
  const localPendingCount = user ? reports.filter(r => r.polres_id === user.polres_id && r.status === 'Verifikasi').length : 0;

  useEffect(() => {
    if (user) {
      setReports(getReports());
      // For Admin Polres, default to Data Entry
      if (user.role === 'admin_polres') {
        setActiveTab('input');
      }
    }
  }, [user]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError(null);
    if (!usernameInput.trim() || !passwordInput) return setLoginError("Kredensial wajib diisi!");
    const res = login(usernameInput, passwordInput);
    if (!res.success) setLoginError(res.message);
  };

  const handleLocalReportAdded = () => {
    setReports(getReports());
  };

  const handleRealtimeNewReport = (newReport) => {
    setReports((prev) => {
      if (prev.some((r) => r.id === newReport.id)) return prev;
      return [newReport, ...prev];
    });
  };

  const handleUpdateStatus = (reportId, newStatus) => {
    try {
      const updated = updateReportStatus(reportId, newStatus);
      setReports(getReports());
      
      // Broadcast status update real-time
      const channel = new BroadcastChannel('patron_sultra_realtime');
      channel.postMessage({
        type: 'STATUS_UPDATED',
        payload: {
          id: reportId,
          status: newStatus,
          no_rangka: updated.no_rangka,
          no_mesin: updated.no_mesin,
          polres_id: updated.polres_id
        }
      });
      channel.close();
    } catch (e) {
      alert(`Gagal merubah status: ${e.message}`);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-[#050a10] flex items-center justify-center font-mono text-[#007BFF] glow-text-blue">MEMULAI PATRON SULTRA...</div>;
  }

  // PREMIUM DARK LOGIN SCREEN
  if (!user) {
    return (
      <div className="min-h-screen bg-[#050a10] flex flex-col items-center justify-center p-4 relative font-sans glossy-black overflow-hidden">
        
        {/* Background glow circle */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#007BFF]/5 blur-3xl" />
        
        <div className="w-full max-w-md bg-[#0d1527]/85 p-8 rounded-2xl border border-[#007BFF]/20 shadow-[0_0_50px_rgba(0,123,255,0.15)] z-10 backdrop-blur-md corner-markers corner-blue">
          
          <div className="mb-8 flex flex-col items-center text-center relative">
            <div className="p-1 mb-4 flex items-center justify-center">
              <Icons.Shield size={130} />
            </div>
            
            <h1 className="text-3xl font-black text-white tracking-tight glow-text-blue mt-2">
              PATRON <span className="text-[#FFB700]">SULTRA</span>
            </h1>
            <p className="text-[9px] text-[#007BFF] font-black tracking-widest mt-1 uppercase">
              Sistem Pencarian & Tracking Ranmor Curian
            </p>
            <div className="mt-3 px-4 py-1.5 bg-[#050a10] border border-[#1e293b] text-[10px] text-white/90 font-bold rounded-lg leading-relaxed max-w-[280px]">
              "CEPAT MELACAK, TEPAT MENINDAK, AMAN UNTUK MASYARAKAT"
            </div>
          </div>

          {loginError && (
            <div className="mb-5 bg-red-950/40 border border-red-900/60 p-3 text-xs text-red-400 rounded-lg text-center font-bold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest mb-1.5 block">Username</label>
              <input type="text" value={usernameInput} onChange={e => setUsernameInput(e.target.value)}
                className="w-full bg-[#050a10] border border-[#1e293b] text-white py-3 px-4 rounded-lg focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] outline-none font-medium transition-all" required />
            </div>
            <div>
              <label className="text-xs font-bold text-tactical-muted uppercase tracking-widest mb-1.5 block">Password</label>
              <input type="password" value={passwordInput} onChange={e => setPasswordInput(e.target.value)}
                className="w-full bg-[#050a10] border border-[#1e293b] text-white py-3 px-4 rounded-lg focus:border-[#007BFF] focus:ring-1 focus:ring-[#007BFF] outline-none font-medium transition-all" required />
            </div>
            <button type="submit" className="w-full bg-[#007BFF] hover:bg-[#0056b3] text-white font-bold tracking-widest uppercase py-3.5 rounded-xl mt-2 transition-all duration-300 shadow-lg shadow-[#007BFF]/30 hover:shadow-[#007BFF]/50 hover:-translate-y-0.5">
              AUTENTIKASI PETUGAS
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#1e293b] text-[10px] text-tactical-muted text-center flex flex-col gap-1">
            <p>Admin Polres: <span className="font-mono text-white/80">polres.kendari / kendari123</span></p>
            <p>Polda Sultra: <span className="font-mono text-white/88">polda.pimpinan / polda123</span></p>
          </div>
        </div>
      </div>
    );
  }

  // LOGGED IN VIEW - PREMIUM DARK HUD
  const analytics = getAnalytics(filter);

  return (
    <div className="flex h-screen bg-[#050a10] font-sans selection:bg-[#007BFF]/30 selection:text-white overflow-hidden text-white">
      <RealtimeAlert onNewReportReceived={handleRealtimeNewReport} onReportStatusUpdated={() => setReports(getReports())} />

      {/* Sidebar - Glossy Navy Black */}
      <aside className="w-72 glossy-black border-r border-[#1e293b] hidden md:flex flex-col z-20 shadow-2xl relative overflow-hidden">
        {/* Glossy Reflective Sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#007BFF]/5 to-[#007BFF]/10 pointer-events-none z-0" />
        
        <div className="p-6 relative z-10 border-b border-[#1e293b] bg-[#050a10]/40">
          <div className="flex items-center gap-4">
            <div className="p-1 rounded-xl">
              <Icons.AppIcon size={46} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-white">PATRON<span className="text-[#FFB700]"> SULTRA</span></h1>
              <p className="text-[9px] text-[#007BFF] font-black tracking-widest mt-0.5">RANMOR TRACKING</p>
            </div>
          </div>
        </div>

        {/* Slogan Banner inside Sidebar */}
        <div className="mx-4 mt-6 p-4 bg-[#0d1527] border border-[#007BFF]/20 rounded-xl relative overflow-hidden text-center z-10">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#007BFF]/5 to-transparent pointer-events-none" />
          <p className="text-[10px] font-black text-[#FFB700] uppercase tracking-widest mb-1.5">SLOGAN</p>
          <p className="text-[11px] font-bold text-white leading-relaxed">
            "CEPAT MELACAK, TEPAT MENINDAK, AMAN UNTUK MASYARAKAT"
          </p>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-6 relative z-10">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${activeTab === 'dashboard' ? 'bg-[#007BFF] text-white shadow-lg shadow-[#007BFF]/25 border-l-4 border-[#FFB700]' : 'text-tactical-muted hover:text-white hover:bg-white/5'
            }`}>
            <Icons.Dashboard /> {user?.role === 'pimpinan_polda' ? 'Dashboard Polda Sultra' : 'Dashboard Polres'}
          </button>

          <button onClick={() => setActiveTab('input')} className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${activeTab === 'input' ? 'bg-[#007BFF] text-white shadow-lg shadow-[#007BFF]/25 border-l-4 border-[#FFB700]' : 'text-tactical-muted hover:text-white hover:bg-white/5'
            }`}>
            <Icons.Form /> Data Entry
          </button>

          <button onClick={() => setActiveTab('tracking')} className={`w-full flex items-center justify-between px-5 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${activeTab === 'tracking' ? 'bg-[#007BFF] text-white shadow-lg shadow-[#007BFF]/25 border-l-4 border-[#FFB700]' : 'text-tactical-muted hover:text-white hover:bg-white/5'
            }`}>
            <div className="flex items-center gap-4">
              <Icons.List />
              <span>Report Tracking</span>
            </div>
            {user?.role === 'pimpinan_polda' && globalPendingCount > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-black bg-[#E10600] text-white rounded-full border border-red-500 animate-pulse shadow-md shadow-[#E10600]/30">
                {globalPendingCount}
              </span>
            )}
          </button>
        </nav>

        <div className="p-6 relative z-10 border-t border-[#1e293b] bg-[#050a10]/40">
          <div className="bg-[#050a10]/80 border border-[#1e293b] rounded-2xl p-4 flex flex-col gap-3 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#007BFF]/10 border border-[#007BFF]/30 flex items-center justify-center font-bold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                {user.role === 'pimpinan_polda' ? 'DIR' : 'POL'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white truncate">{user.nama_petugas}</p>
                <p className="text-[10px] text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Online Sultra
                </p>
              </div>
            </div>
            <button onClick={logout} className="mt-2 w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-transparent border border-[#1e293b] text-slate-300 rounded-lg text-xs font-bold hover:bg-[#E10600] hover:text-white hover:border-[#E10600] transition-all duration-300">
              <Icons.Logout /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area - Dark Gray Grid Background */}
      <main className="flex-1 overflow-y-auto custom-scrollbar relative">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          {activeTab === 'dashboard' && user?.role === 'pimpinan_polda' && <DashboardPoldaView filter={filter} setFilter={setFilter} analytics={analytics} onNavigateToTracking={(polresId) => {
            setTrackingFilterTab(polresId);
            setActiveTab('tracking');
          }} />}
          {activeTab === 'dashboard' && user?.role === 'admin_polres' && <DashboardPolresView filter={filter} setFilter={setFilter} user={user} onNavigateToTracking={(polresId) => {
            setTrackingFilterTab(polresId);
            setActiveTab('tracking');
          }} />}
          {activeTab === 'input' && <FormEntryView user={user} onLocalReportAdded={handleLocalReportAdded} />}
          {activeTab === 'tracking' && <ReportTrackingView user={user} reports={reports} onUpdateStatus={handleUpdateStatus} onTerbitkanLP={setActiveDocumentReport} initialFilterTab={trackingFilterTab} />}
        </div>
      </main>
      {activeDocumentReport && (
        <LPDocumentModal 
          report={activeDocumentReport} 
          onClose={() => setActiveDocumentReport(null)} 
        />
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #007BFF; }
      `}} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}
