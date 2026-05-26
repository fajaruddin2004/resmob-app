import React from 'react';
import { ClipboardList, ShieldAlert, ShieldCheck, Target } from 'lucide-react';

export default function DashboardStats({ stats }) {
  const items = [
    {
      title: "TOTAL LAPORAN",
      value: stats.totalLaporan,
      icon: ClipboardList,
      color: "border-tactical-border text-tactical-dark bg-tactical-bg",
      glowClass: "text-tactical-dark",
      shadowGlow: "shadow-3d",
      desc: "Laporan terdaftar se-Sultra"
    },
    {
      title: "KENDARAAN DPB (HILANG)",
      value: stats.totalDpb,
      icon: ShieldAlert,
      color: "border-criminal-light text-criminal-dark bg-criminal/10",
      glowClass: "text-criminal",
      shadowGlow: "shadow-3d",
      desc: "Daftar Pencarian Barang"
    },
    {
      title: "KENDARAAN DITEMUKAN",
      value: stats.totalDitemukan,
      icon: ShieldCheck,
      color: "border-polri-gold/30 text-polri-gold bg-polri-gold/10",
      glowClass: "text-polri-gold glow-text-gold",
      shadowGlow: "shadow-glow-gold",
      desc: "Telah dikembalikan ke pemilik"
    },
    {
      title: "CLEARANCE RATE",
      value: `${stats.clearanceRateGlobal}%`,
      icon: Target,
      color: "border-tactical-dark/30 text-tactical-dark bg-tactical-dark/10",
      glowClass: "text-tactical-dark",
      shadowGlow: "shadow-3d",
      desc: "Rasio penemuan kasus"
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className={`relative border bg-tactical-panel p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 corner-dark ${item.shadowGlow} border-tactical-border rounded-lg`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-tactical-muted block mb-1 font-bold">
                  {item.title}
                </span>
                <span className={`text-3xl lg:text-4xl font-mono font-bold tracking-tight ${item.glowClass}`}>
                  {item.value}
                </span>
              </div>
              <div className={`p-2 border rounded-full ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            
            <div className="border-t border-tactical-border pt-2">
              <span className="text-[11px] text-tactical-muted font-sans block">
                {item.desc}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
