import React from 'react';
import { AlertOctagon, TrendingUp, Shield } from 'lucide-react';

export default function HotspotLeaderboard({ leaderboard }) {
  // Find max count to calculate proportional percentages for the bars
  const maxCount = leaderboard.length > 0 ? Math.max(...leaderboard.map(item => item.count)) : 1;

  return (
    <div className="border border-tactical-border bg-tactical-panel/85 p-6 corner-markers h-full">
      <div className="flex items-center justify-between border-b border-tactical-border/60 pb-3 mb-5">
        <div className="flex items-center space-x-2">
          <AlertOctagon className="h-4.5 w-4.5 text-red-500 animate-flash-red" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-white font-sans">
            HOTSPOT LEADERBOARD (KERAWANAN WILAYAH)
          </h3>
        </div>
        <div className="flex items-center space-x-1 font-mono text-[10px] text-red-400 border border-red-500/20 bg-red-950/20 px-2 py-0.5 font-bold">
          <TrendingUp className="h-3 w-3" />
          <span>ORDER BY COUNT DESC</span>
        </div>
      </div>

      {leaderboard.length === 0 ? (
        <div className="py-12 text-center text-tactical-muted font-mono text-xs">
          TIDAK ADA DATA WILAYAH TERINTEGRASI
        </div>
      ) : (
        <div className="space-y-4">
          {leaderboard.map((item, index) => {
            const percentage = maxCount > 0 ? (item.count / maxCount) * 100 : 0;
            
            // Visual rankings formatting
            const isTop1 = index === 0;
            const isTop2 = index === 1;
            const rankNum = (index + 1).toString().padStart(2, '0');

            return (
              <div key={item.id} className="group relative">
                {/* Ranking, Name, and Count Labels */}
                <div className="flex justify-between items-center mb-1.5 font-mono text-xs">
                  <div className="flex items-center space-x-3">
                    <span className={`font-bold ${
                      isTop1 
                        ? 'text-red-500 glow-text-red font-extrabold' 
                        : isTop2 
                          ? 'text-orange-500 font-bold' 
                          : 'text-tactical-muted'
                    }`}>
                      #{rankNum}
                    </span>
                    <span className="text-white hover:text-red-400 transition-colors font-bold tracking-wide">
                      {item.nama}
                    </span>
                    <span className="text-[10px] text-tactical-muted bg-tactical-border/40 px-1.5 py-0.2 rounded font-normal">
                      {item.kode}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-right">
                    <span className="text-white font-bold font-mono">
                      {item.count}
                    </span>
                    <span className="text-[10px] text-tactical-muted font-normal">
                      KEJADIAN
                    </span>
                  </div>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full h-2.5 bg-black/40 border border-tactical-border/60 overflow-hidden flex">
                  <div
                    style={{ width: `${Math.max(percentage, 2)}%` }}
                    className={`h-full transition-all duration-700 ease-out relative ${
                      isTop1
                        ? 'bg-gradient-to-r from-red-800 to-red-500 shadow-glow-red'
                        : isTop2
                          ? 'bg-gradient-to-r from-orange-800 to-orange-500'
                          : 'bg-gradient-to-r from-zinc-800 to-zinc-500'
                    }`}
                  >
                    {/* Glowing end cap for Top 1 */}
                    {isTop1 && (
                      <span className="absolute right-0 top-0 bottom-0 w-[4px] bg-red-400 shadow-glow-red animate-pulse" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* High-tech stats overview footer */}
      <div className="mt-6 border-t border-tactical-border/40 pt-4 flex justify-between items-center font-mono text-[10px] text-tactical-muted">
        <div className="flex items-center space-x-1.5">
          <Shield className="h-3.5 w-3.5 text-tactical-muted" />
          <span>SISTEM INFORMASI DATABASE RESMOB</span>
        </div>
        <span>LIVE UPDATES ACTIVATED</span>
      </div>
    </div>
  );
}
