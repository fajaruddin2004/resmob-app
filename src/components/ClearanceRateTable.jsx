import React from 'react';
import { Target, CheckCircle, ShieldAlert, Award } from 'lucide-react';

export default function ClearanceRateTable({ polresStats }) {
  // Sort polres stats alphabetically or by clearance rate
  const sortedStats = [...polresStats].sort((a, b) => b.clearanceRate - a.clearanceRate);

  const getRateColor = (rate) => {
    if (rate >= 70) return 'text-green-500 bg-green-950/20 border-green-500/20';
    if (rate >= 40) return 'text-yellow-500 bg-yellow-950/20 border-yellow-500/20';
    return 'text-red-500 bg-red-950/20 border-red-500/20';
  };

  const getBarColor = (rate) => {
    if (rate >= 70) return 'bg-gradient-to-r from-green-700 to-green-500 shadow-glow-green';
    if (rate >= 40) return 'bg-gradient-to-r from-yellow-700 to-yellow-500 shadow-glow-gold';
    return 'bg-gradient-to-r from-red-700 to-red-500 shadow-glow-red';
  };

  return (
    <div className="border border-tactical-border bg-tactical-panel/85 p-6 corner-markers h-full">
      <div className="flex items-center justify-between border-b border-tactical-border/60 pb-3 mb-5">
        <div className="flex items-center space-x-2">
          <Target className="h-4.5 w-4.5 text-yellow-500" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-white font-sans">
            CLEARANCE RATE (KINERJA PENEMUAN KASUS)
          </h3>
        </div>
        <div className="flex items-center space-x-1 font-mono text-[10px] text-yellow-400 border border-yellow-500/20 bg-yellow-950/20 px-2 py-0.5 font-bold">
          <Award className="h-3 w-3" />
          <span>RANKED BY RATE DESC</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-tactical-border text-tactical-muted text-[10px] uppercase tracking-wider">
              <th className="py-2.5 font-semibold">WILAYAH HUKUM</th>
              <th className="py-2.5 text-center font-semibold">LAPORAN</th>
              <th className="py-2.5 text-center font-semibold">DPB</th>
              <th className="py-2.5 text-center font-semibold">DITEMUKAN</th>
              <th className="py-2.5 text-right font-semibold">RASIO SUCCESS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tactical-border/40">
            {sortedStats.map((item) => {
              const hasReports = item.count > 0;
              return (
                <tr key={item.id} className="hover:bg-tactical-border/20 transition-colors">
                  {/* Polres Name */}
                  <td className="py-3 pr-2 text-white font-bold tracking-wide font-sans">
                    {item.nama}
                  </td>
                  
                  {/* Total Reports */}
                  <td className="py-3 text-center text-tactical-text font-bold">
                    {item.count}
                  </td>

                  {/* DPB (Hilang) */}
                  <td className="py-3 text-center text-red-400 font-bold">
                    {item.dpb}
                  </td>

                  {/* Ditemukan */}
                  <td className="py-3 text-center text-green-400 font-bold">
                    {item.ditemukan}
                  </td>

                  {/* Success Rate with Progress Bar */}
                  <td className="py-3 pl-2 text-right">
                    <div className="flex items-center justify-end space-x-3">
                      <div className="hidden w-20 h-2 bg-black/40 border border-tactical-border/50 overflow-hidden sm:block">
                        {hasReports && (
                          <div 
                            style={{ width: `${item.clearanceRate}%` }} 
                            className={`h-full transition-all duration-500 ${getBarColor(item.clearanceRate)}`} 
                          />
                        )}
                      </div>
                      
                      <span className={`px-2 py-0.5 border text-[10px] font-bold ${
                        hasReports ? getRateColor(item.clearanceRate) : 'text-tactical-muted bg-tactical-border/20 border-tactical-border/30'
                      }`}>
                        {hasReports ? `${item.clearanceRate}%` : '0%'}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
