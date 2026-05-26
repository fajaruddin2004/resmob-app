import React, { useEffect, useState } from 'react';
import { ShieldAlert, X, Volume2, MapPin, Hash, User, AlertTriangle } from 'lucide-react';
import { getRealtimeChannel, playTacticalAlertSound } from '../utils/realtime';

export default function RealtimeAlert({ onNewReportReceived, onReportStatusUpdated }) {
  const [activeAlerts, setActiveAlerts] = useState([]);

  useEffect(() => {
    const channel = getRealtimeChannel();
    if (!channel) return;

    const handleMessage = (event) => {
      if (event.data.type === 'NEW_REPORT') {
        const newReport = event.data.payload;
        
        // Play synthesized futuristic tactical ping
        playTacticalAlertSound();

        // Append to local alerts overlay
        const alertId = Date.now() + Math.random().toString(36).substr(2, 5);
        const alertObject = { id: alertId, type: 'NEW_REPORT', data: newReport };

        setActiveAlerts((prev) => [...prev, alertObject]);

        // Trigger parent state update
        if (onNewReportReceived) {
          onNewReportReceived(newReport);
        }

        // Auto-dismiss after 10 seconds
        setTimeout(() => {
          dismissAlert(alertId);
        }, 10000);
      } else if (event.data.type === 'STATUS_UPDATED') {
        const payload = event.data.payload;

        // Play tactical audio cue
        playTacticalAlertSound();

        // Append to local alerts overlay
        const alertId = Date.now() + Math.random().toString(36).substr(2, 5);
        const alertObject = { id: alertId, type: 'STATUS_UPDATED', data: payload };

        setActiveAlerts((prev) => [...prev, alertObject]);

        // Trigger parent state update to refresh list & metrics live!
        if (onReportStatusUpdated) {
          onReportStatusUpdated();
        }

        // Auto-dismiss after 10 seconds
        setTimeout(() => {
          dismissAlert(alertId);
        }, 10000);
      }
    };

    channel.addEventListener('message', handleMessage);
    return () => {
      channel.removeEventListener('message', handleMessage);
    };
  }, [onNewReportReceived, onReportStatusUpdated]);

  const dismissAlert = (id) => {
    setActiveAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  if (activeAlerts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4 max-w-sm w-full px-4 sm:px-0">
      {activeAlerts.map((alert) => {
        const { data, type } = alert;

        if (type === 'STATUS_UPDATED') {
          return (
            <div
              key={alert.id}
              className="relative border border-[#FFB700] bg-[#0d1527]/98 text-white p-5 shadow-glow-gold corner-markers flex flex-col select-none border-l-4 border-l-[#FFB700] corner-gold"
            >
              {/* Top Bar with Dismiss and Header */}
              <div className="flex justify-between items-center border-b border-[#FFB700]/30 pb-2 mb-3">
                <div className="flex items-center space-x-2 text-[#FFB700]">
                  <ShieldAlert className="h-4 w-4" />
                  <span className="font-mono text-xs font-bold tracking-widest uppercase animate-pulse text-[#FFB700] glow-text-gold">
                    SINKRONISASI STATUS
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="text-[9px] font-mono bg-amber-950 text-[#FFB700] border border-[#FFB700]/25 px-1.5 py-0.5 uppercase font-bold flex items-center space-x-1">
                    <Volume2 className="h-2.5 w-2.5" />
                    <span>LIVE LINK</span>
                  </div>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="text-tactical-muted hover:text-[#FFB700] p-0.5 rounded transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Alert Body info */}
              <div className="space-y-2 font-mono text-xs">
                <p className="font-sans font-black text-sm text-white uppercase tracking-wide">
                  {data.status === 'Verifikasi' ? 'KLAIM TEMUAN PENYIDIK' : 'KASUS RESMI DITUTUP'}
                </p>
                <p className="text-slate-300 pt-1 leading-relaxed text-[11px]">
                  {data.status === 'Verifikasi' 
                    ? `Polres melaporkan bahwa ranmor dengan No. Rangka ${data.no_rangka} telah ditemukan. Menunggu verifikasi Polda Sultra.`
                    : `Kasus ranmor No. Rangka ${data.no_rangka} resmi diverifikasi selesai & ditutup oleh Pimpinan Polda.`
                  }
                </p>
                
                <div className="bg-[#FFB700]/10 border border-[#FFB700]/15 p-2 mt-2 text-[10px] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">NO. RANGKA:</span>
                    <span className="text-white font-bold">{data.no_rangka}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">STATUS BARU:</span>
                    <span className={`font-bold ${data.status === 'Verifikasi' ? 'text-[#FFB700]' : 'text-emerald-400'}`}>
                      {data.status === 'Verifikasi' ? 'VERIFIKASI' : 'SELESAI'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pulsing visual light line */}
              <div className="absolute left-0 bottom-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFB700] to-transparent opacity-80" />
            </div>
          );
        }

        return (
          <div
            key={alert.id}
            className="relative border border-[#007BFF] bg-[#0d1527]/95 text-white p-5 shadow-glow-blue corner-markers flex flex-col select-none border-l-4 border-l-[#FFB700] corner-blue"
          >
            {/* Top Bar with Dismiss and Header */}
            <div className="flex justify-between items-center border-b border-[#007BFF]/30 pb-2 mb-3">
              <div className="flex items-center space-x-2 text-[#007BFF]">
                <AlertTriangle className="h-4 w-4 text-[#FFB700]" />
                <span className="font-mono text-xs font-bold tracking-widest uppercase animate-pulse text-[#FFB700] glow-text-gold">
                  ALARM PATRON SULTRA
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="text-[9px] font-mono bg-blue-950 text-[#007BFF] border border-[#007BFF]/25 px-1.5 py-0.5 uppercase font-bold flex items-center space-x-1">
                  <Volume2 className="h-2.5 w-2.5" />
                  <span>AUDIO ON</span>
                </div>
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="text-tactical-muted hover:text-[#007BFF] p-0.5 rounded transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Alert Body info */}
            <div className="space-y-2.5 font-mono text-xs">
              {/* Region */}
              <div className="flex items-center space-x-2 text-white">
                <MapPin className="h-4 w-4 text-[#007BFF] flex-shrink-0" />
                <span className="font-sans font-extrabold text-sm uppercase text-[#007BFF]">
                  {data.polres_nama || "POLRES WILAYAH"}
                </span>
              </div>

              {/* Pelapor */}
              <div className="flex items-center space-x-2 text-tactical-text">
                <User className="h-3.5 w-3.5 text-tactical-muted flex-shrink-0" />
                <span className="font-sans text-[13px] font-semibold">{data.nama_pelapor}</span>
                <span className="text-[10px] text-tactical-muted">({data.no_hp_pelapor})</span>
              </div>

              {/* Vehicle chassis/engine identifiers */}
              <div className="bg-[#007BFF]/10 border border-[#007BFF]/15 p-2 space-y-1 mt-1 text-[11px]">
                <div className="flex justify-between items-center">
                  <span className="text-tactical-muted">NO. RANGKA:</span>
                  <span className="text-white font-bold tracking-wider">{data.no_rangka}</span>
                </div>
                <div className="flex justify-between items-center border-t border-[#007BFF]/10 pt-1 mt-1">
                  <span className="text-tactical-muted">NO. MESIN:</span>
                  <span className="text-[#FFB700] font-bold tracking-wider">{data.no_mesin}</span>
                </div>
              </div>

              {/* Address details */}
              <div className="text-[10px] text-tactical-muted italic font-sans pl-1 pt-1 border-l border-[#007BFF]/20 leading-relaxed">
                TKP: {data.alamat_tkp}
              </div>
            </div>

            {/* Pulsing visual light line */}
            <div className="absolute left-0 bottom-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#007BFF] to-transparent opacity-80" />
          </div>
        );
      })}
    </div>
  );
}
