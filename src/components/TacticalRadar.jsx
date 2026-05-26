import React, { useEffect, useRef, useState } from 'react';
import { Shield, Radio, Locate, Landmark } from 'lucide-react';
import { getPolres } from '../utils/mockDb';

export default function TacticalRadar({ reports, onPolresClick }) {
  const canvasRef = useRef(null);
  const polresList = getPolres();
  const [hoveredPolres, setHoveredPolres] = useState(null);
  
  // High-performance mutable ref to pass hover state to canvas without tearing/re-instantiating the loop
  const hoveredPolresRef = useRef(null);
  useEffect(() => {
    hoveredPolresRef.current = hoveredPolres;
  }, [hoveredPolres]);

  const [cssRect, setCssRect] = useState({ width: 360, height: 360 });

  // Coordinate mapping helper
  const mapCoordinatesToRadar = (lat, lng, width, height) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) / 2 - 20;

    const minLat = -5.8;
    const maxLat = -3.5;
    const minLng = 121.2;
    const maxLng = 123.8;

    const normX = (lng - minLng) / (maxLng - minLng);
    const normY = 1 - (lat - minLat) / (maxLat - minLat);

    const x = centerX + (normX - 0.5) * 2 * maxRadius;
    const y = centerY + (normY - 0.5) * 2 * maxRadius;

    return { x, y };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let angle = 0;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth || 360;
      canvas.height = 360;
      setCssRect({ width: canvas.clientWidth, height: canvas.clientHeight });
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const drawRadar = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) / 2 - 20;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(0, 123, 255, 0.15)';
      ctx.lineWidth = 1;
      
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (r / 4) * i, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
        ctx.font = '8px monospace';
        ctx.fillText(`${i * 25}% RANGE`, cx + 5, cy - (r / 4) * i + 8);
      }

      ctx.strokeStyle = 'rgba(0, 123, 255, 0.2)';
      ctx.beginPath();
      ctx.moveTo(cx - r - 5, cy); ctx.lineTo(cx + r + 5, cy);
      ctx.moveTo(cx, cy - r - 5); ctx.lineTo(cx, cy + r + 5);
      ctx.stroke();

      for (let d = 0; d < 360; d += 45) {
        const rad = (d * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(rad) * r, cy + Math.sin(rad) * r);
        ctx.strokeStyle = 'rgba(0, 123, 255, 0.05)';
        ctx.stroke();
      }

      polresList.forEach((polres) => {
        const { x, y } = mapCoordinatesToRadar(polres.lat, polres.lng, w, h);
        const polresReports = reports.filter((rep) => rep.polres_id === polres.id);
        const activeThefts = polresReports.filter((rep) => rep.status === 'DPB' || rep.status === 'Proses').length;
        const hoveredVal = hoveredPolresRef.current;
        const isHovered = hoveredVal && polres.id === hoveredVal.id;

        if (isHovered) {
          ctx.strokeStyle = '#FFB700';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 12, -Math.PI/4, Math.PI/4);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 12, Math.PI - Math.PI/4, Math.PI + Math.PI/4);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(0, 123, 255, 0.3)';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(x - 18, y); ctx.lineTo(x + 18, y);
          ctx.moveTo(x, y - 18); ctx.lineTo(x, y + 18);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        
        if (activeThefts > 0) {
          ctx.fillStyle = '#E10600';
          const pulse = (Math.sin(Date.now() / 150) + 1.2) * (isHovered ? 6 : 4);
          ctx.beginPath();
          ctx.arc(x, y, pulse + 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(225, 6, 0, 0.15)';
          ctx.fill();
        } else {
          ctx.fillStyle = '#FFB700';
        }
        
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isHovered ? '#FFB700' : 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = activeThefts > 0 ? '#E10600' : '#FFB700';
        ctx.font = isHovered ? 'bold 10px monospace' : '9px monospace';
        ctx.fillText(polres.kode_wilayah, x + 7, y - 2);
      });

      const sweepRad = (angle * Math.PI) / 180;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, 'rgba(0, 123, 255, 0.05)');
      grad.addColorStop(1, 'rgba(0, 123, 255, 0.01)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, sweepRad - 0.25, sweepRad, false);
      ctx.lineTo(cx, cy);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0, 123, 255, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweepRad) * r, cy + Math.sin(sweepRad) * r);
      ctx.stroke();

      angle = (angle + 1.2) % 360;
      animationId = requestAnimationFrame(drawRadar);
    };

    drawRadar();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [reports, polresList]);

  return (
    <div className="border border-tactical-border bg-tactical-panel/85 p-6 corner-markers flex flex-col justify-between h-full relative select-none">
      <div className="flex items-center justify-between border-b border-tactical-border/60 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <Radio className="h-4.5 w-4.5 text-patron-blue animate-pulse" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-white font-sans">
            RADAR TAKTIS PATRON SULTRA
          </h3>
        </div>
        <span className="font-mono text-[9px] text-tactical-muted uppercase font-bold flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-patron-blue animate-ping inline-block mr-1" />
          GEO-HOTSPOTS
        </span>
      </div>

      <div className="relative flex justify-center items-center bg-black/60 border border-tactical-border/50 p-2 overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="block z-10 max-w-full pointer-events-none" 
        />
        
        {/* DOM-based invisible overlay buttons for GUARANTEED hits */}
        {polresList.map(polres => {
          const w = canvasRef.current?.width || 360;
          const h = canvasRef.current?.height || 360;
          const { x, y } = mapCoordinatesToRadar(polres.lat, polres.lng, w, h);
          const scaleX = w / cssRect.width;
          const scaleY = h / cssRect.height;
          const left = x / scaleX;
          const top = y / scaleY;

          return (
            <button
              key={polres.id}
              onClick={() => onPolresClick && onPolresClick(polres.id)}
              onMouseEnter={() => {
                const polresReports = reports.filter((rep) => rep.polres_id === polres.id);
                const active = polresReports.filter((rep) => rep.status === 'DPB' || rep.status === 'Proses').length;
                const recovered = polresReports.filter((rep) => rep.status === 'Selesai' || rep.status === 'Ditemukan').length;
                setHoveredPolres({
                  ...polres,
                  active,
                  recovered,
                  total: polresReports.length,
                  rate: polresReports.length > 0 ? Math.round((recovered / polresReports.length) * 100) : 0,
                  clientX: left,
                  clientY: top
                });
              }}
              onMouseLeave={() => setHoveredPolres(null)}
              className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer rounded-full bg-transparent hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-[#007BFF]/50"
              style={{ left, top }}
              title={`Klik untuk melihat detail ${polres.nama}`}
            />
          );
        })}

        {hoveredPolres && (
          <div 
            className="absolute bg-[#0d1527]/95 border border-[#007BFF]/30 p-4 rounded-xl shadow-glow-blue pointer-events-none z-50 font-sans text-xs w-52 backdrop-blur-md animate-in fade-in zoom-in-95 duration-150"
            style={{
              left: `${hoveredPolres.clientX + 10}px`,
              top: `${hoveredPolres.clientY + 10}px`,
            }}
          >
            <div className="flex items-center justify-between border-b border-[#1e293b] pb-2 mb-2">
              <span className="font-extrabold text-[#FFB700] uppercase tracking-wide truncate max-w-[130px]">
                {hoveredPolres.nama}
              </span>
              <span className="font-mono text-[9px] bg-blue-950 text-[#007BFF] px-1.5 py-0.5 rounded font-bold">
                {hoveredPolres.kode_wilayah}
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[10px] text-slate-300">
              <div className="flex justify-between">
                <span>TOTAL LP:</span>
                <span className="text-white font-bold">{hoveredPolres.total} UNIT</span>
              </div>
              <div className="flex justify-between">
                <span>ACTIVE (DPB):</span>
                <span className="text-[#E10600] font-bold">{hoveredPolres.active} UNIT</span>
              </div>
              <div className="flex justify-between">
                <span>RECOVERED:</span>
                <span className="text-emerald-400 font-bold">{hoveredPolres.recovered} UNIT</span>
              </div>
              <div className="flex justify-between border-t border-[#1e293b] pt-1.5 mt-1.5 font-sans font-extrabold">
                <span className="text-slate-400">CLEARANCE RATE:</span>
                <span className="text-[#FFB700]">{hoveredPolres.rate}%</span>
              </div>
            </div>
            {onPolresClick && (
              <div className="mt-2 text-[8px] text-[#007BFF] font-black tracking-wider uppercase text-center animate-pulse pt-1 border-t border-[#1e293b]/55">
                KLIK UNTUK FILTER DATA
              </div>
            )}
          </div>
        )}

        <div className="absolute top-3 left-3 z-20 font-mono text-[8px] text-tactical-muted uppercase tracking-widest leading-normal pointer-events-none">
          SECURE SECTOR: SULTRA<br />
          GRID: 122.51E / 3.98S<br />
          SYS: RESPONSIVE HUD
        </div>

        <div className="absolute bottom-3 right-3 z-20 font-mono text-[8px] text-patron-blue font-bold uppercase tracking-wider pointer-events-none">
          TACTICAL SCANNER
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full border border-white/5 pointer-events-none bg-gradient-to-tr from-transparent via-white/2 to-transparent z-0" />
      </div>

      {/* Quick stats footer for radar */}
      <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[10px] font-mono border-t border-tactical-border/40 pt-4">
        <div className="border-r border-tactical-border/40 py-1">
          <span className="text-tactical-muted block">ACTIVE TARGETS (DPB)</span>
          <span className="text-red-500 font-bold text-sm tracking-wide">
            {reports.filter((r) => r.status === 'DPB' || r.status === 'Proses').length} UNIT
          </span>
        </div>
        <div className="py-1">
          <span className="text-tactical-muted block">RECOVERED (DITEMUKAN)</span>
          <span className="text-patron-gold glow-text-gold font-bold text-sm tracking-wide">
            {reports.filter((r) => r.status === 'Ditemukan' || r.status === 'Selesai').length} UNIT
          </span>
        </div>
      </div>
    </div>
  );
}
