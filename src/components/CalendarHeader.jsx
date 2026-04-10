import React from 'react';
import { ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import { format } from 'date-fns';
import { useTheme } from '../context/ThemeContext';

const CalendarHeader = ({ currentDate, onPrev, onNext, onToday, view, setView }) => {
  const { theme, toggleTheme } = useTheme();

  const views = [
    { id: 'month', label: 'Month' },
    { id: 'week', label: 'Week' },
    { id: 'day', label: 'Day' }
  ];

  return (
    <div className="relative pt-6 pb-4 px-8 border-b border-gray-100 dark:border-white/5 bg-paper-light dark:bg-paper-dark">
      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-accent-blue transition-colors z-30"
      >
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      <div className="flex flex-col items-center gap-4">
        <span className="text-[10px] font-display font-bold uppercase tracking-[0.4em] text-accent-blue dark:text-accent-light-blue opacity-50">
          Interactive Wall Calendar
        </span>
        
        <div className="flex flex-col md:flex-row items-center gap-6 justify-between w-full max-w-2xl">
          {/* View Switcher */}
          <div className="flex bg-gray-100 dark:bg-white/5 p-1 rounded-xl order-2 md:order-1">
            {views.map(v => (
              <button
                key={v.id}
                onClick={() => setView(v.id)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  view === v.id 
                    ? 'bg-paper-light dark:bg-white/10 text-accent-blue shadow-sm' 
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-white/60'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-6 order-1 md:order-2">
            <button onClick={onPrev} className="p-1 text-gray-400 hover:text-accent-blue transition-colors">
              <ChevronLeft size={24} />
            </button>
            <div className="text-center min-w-[150px]">
              <h1 className="text-3xl font-display font-bold text-gray-800 dark:text-white uppercase tracking-tight leading-none mb-1">
                {view === 'day' ? format(currentDate, 'MMMM d') : format(currentDate, 'MMMM')}
              </h1>
              <p className="text-[10px] font-medium text-gray-400 dark:text-white/20 uppercase tracking-[0.3em]">
                {format(currentDate, 'yyyy')}
              </p>
            </div>
            <button onClick={onNext} className="p-1 text-gray-400 hover:text-accent-blue transition-colors">
              <ChevronRight size={24} />
            </button>
          </div>

          <button 
            onClick={onToday}
            className="text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:text-accent-blue transition-colors order-3"
          >
            Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarHeader;
