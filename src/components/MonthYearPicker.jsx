import React, { useState, useRef, useEffect } from 'react';

// Indonesian month names for labeling
const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const SHORT_MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'
];

export default function MonthYearPicker({ filter, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Parse initial year and month from filter
  const today = new Date();
  const currentYearNum = today.getFullYear();
  const currentMonthNum = today.getMonth() + 1; // 1-indexed

  // Determine active year shown in the picker
  const [pickerYear, setPickerYear] = useState(currentYearNum);

  // Sync picker year when filter changes to a specific month/year
  useEffect(() => {
    if (filter.match(/^\d{4}-\d{2}$/)) {
      const year = parseInt(filter.split('-')[0]);
      setPickerYear(year);
    } else if (filter.match(/^\d{4}$/)) {
      const year = parseInt(filter);
      setPickerYear(year);
    }
  }, [filter]);

  // Click outside detector to close popover
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Helper to determine the button label text
  const getDisplayLabel = () => {
    if (filter === 'hari_ini') return 'HARI INI';
    if (filter === 'minggu_ini') return 'MINGGU INI';
    if (filter === 'semua') return 'SEMUA WAKTU';
    
    if (filter.match(/^\d{4}-\d{2}$/)) {
      const [year, month] = filter.split('-');
      const mIdx = parseInt(month) - 1;
      return `${MONTH_NAMES[mIdx] || '' } ${year}`;
    }
    if (filter.match(/^\d{4}$/)) {
      return `Tahun ${filter}`;
    }
    
    // Default fallback
    return 'BULAN INI';
  };

  const handlePrevYear = (e) => {
    e.stopPropagation();
    setPickerYear(prev => prev - 1);
  };

  const handleNextYear = (e) => {
    e.stopPropagation();
    setPickerYear(prev => prev + 1);
  };

  const handleMonthSelect = (monthIdx) => {
    const formattedMonth = (monthIdx + 1).toString().padStart(2, '0');
    onChange(`${pickerYear}-${formattedMonth}`);
    setIsOpen(false);
  };

  const handleAllMonthsInYear = () => {
    onChange(pickerYear.toString());
    setIsOpen(false);
  };

  const handleQuickPreset = (preset) => {
    if (preset === 'bulan_ini') {
      const formattedMonth = currentMonthNum.toString().padStart(2, '0');
      onChange(`${currentYearNum}-${formattedMonth}`);
    } else {
      onChange(preset);
    }
    setIsOpen(false);
  };

  // Determine if a month button is active
  const isMonthActive = (monthIdx) => {
    const formattedMonth = (monthIdx + 1).toString().padStart(2, '0');
    return filter === `${pickerYear}-${formattedMonth}`;
  };

  // Determine if "All Months in Year" is active
  const isYearActive = filter === pickerYear.toString();

  const isCurrentFilterFormatted = filter.match(/^\d{4}-\d{2}$/) || filter.match(/^\d{4}$/);

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`px-4 py-2 text-xs font-bold tracking-widest rounded-lg flex items-center gap-2 border transition-all duration-300 ${
          isCurrentFilterFormatted
            ? 'bg-[#007BFF] text-white border-[#0056b3] shadow-md hover:bg-[#0056b3]'
            : 'bg-[#050a10] hover:bg-white/5 text-slate-300 border-[#1e293b] hover:text-white shadow-sm'
        }`}
        title="Pilih Bulan & Tahun Kustom"
      >
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#007BFF]' : 'text-slate-400'}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>{getDisplayLabel().toUpperCase()}</span>
        <svg
          className="w-3.5 h-3.5 opacity-60 ml-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Popover Panel - Tactical Dark Style */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-[#0d1527] border border-[#1e293b] shadow-2xl rounded-2xl p-5 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
          
          {/* Year Nav Header */}
          <div className="flex items-center justify-between border-b border-[#1e293b] pb-3 mb-4">
            <button
              type="button"
              onClick={handlePrevYear}
              className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-lg font-black text-white tracking-tight font-sans">
              {pickerYear}
            </span>
            <button
              type="button"
              onClick={handleNextYear}
              className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Month Grid */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {SHORT_MONTH_NAMES.map((monthName, idx) => {
              const active = isMonthActive(idx);
              return (
                <button
                  key={monthName}
                  type="button"
                  onClick={() => handleMonthSelect(idx)}
                  className={`py-2 px-1 text-xs font-bold rounded-lg border transition-all ${
                    active
                      ? 'bg-[#007BFF] border-[#0056b3] text-white shadow-md'
                      : 'bg-[#050a10] border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {monthName}
                </button>
              );
            })}
          </div>

          {/* Whole Year Filter Button */}
          <button
            type="button"
            onClick={handleAllMonthsInYear}
            className={`w-full py-2.5 px-4 mb-3 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all flex items-center justify-center gap-2 ${
              isYearActive
                ? 'bg-[#007BFF] border-[#0056b3] text-white shadow-md'
                : 'bg-[#050a10] hover:bg-white/5 border-[#1e293b] text-slate-300 hover:text-white font-semibold'
            }`}
          >
            <svg className="w-4 h-4 text-[#007BFF]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Semua Bulan di {pickerYear}</span>
          </button>

          {/* Quick Presets Footer */}
          <div className="flex items-center justify-between border-t border-[#1e293b] pt-3 text-xs">
            <button
              type="button"
              onClick={() => handleQuickPreset('semua')}
              className="font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-wider"
            >
              Semua Waktu
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('bulan_ini')}
              className="font-bold text-[#FFB700] hover:text-[#FFC72C] transition-colors uppercase tracking-wider"
            >
              Bulan Ini
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
