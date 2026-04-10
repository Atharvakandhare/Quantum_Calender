import React from 'react';
import { format, addHours, startOfDay, isSameDay } from 'date-fns';

const DayView = ({ currentDate, events, note, onNoteChange, onDateClick, onDeleteEvent }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const dayEvents = events.filter(e => isSameDay(new Date(e.date), currentDate));

  return (
    <div className="flex flex-col md:flex-row min-h-[500px]">
      {/* Integrated Notes Sidebar */}
      <div className="w-full md:w-1/3 p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200 dark:border-white/5 bg-gray-50/30 dark:bg-white/[0.01]">
        <h3 className="text-sm font-display font-bold text-accent-blue dark:text-accent-light-blue uppercase tracking-widest mb-4">
          Daily Log / Notes
        </h3>
        <textarea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder={`Notes for ${format(currentDate, 'MMMM do')}...`}
          className="w-full h-[300px] md:h-full bg-transparent border-none focus:ring-0 text-gray-700 dark:text-white/70 p-0 ruled-lines resize-none overflow-hidden"
          style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, rgba(0,0,0,0.05) 39px, rgba(0,0,0,0.05) 40px)' }}
        />
      </div>

      {/* Day Details Section */}
      <div className="flex-1 overflow-auto max-h-[600px] p-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-white/20">Active Day</span>
            <h2 className="text-2xl font-display font-bold text-gray-800 dark:text-white">{format(currentDate, 'EEEE, MMMM do')}</h2>
          </div>
          <div className="px-4 py-2 rounded-xl bg-accent-blue/10 text-accent-blue font-bold text-xs uppercase tracking-widest border border-accent-blue/10">
            {dayEvents.length} Events Scheduled
          </div>
        </div>

        <div className="space-y-2">
          {hours.map(hour => {
            const hourDate = addHours(startOfDay(currentDate), hour);
            const eventsInHour = dayEvents.slice(0, 1); // Mock: put first event in various hours for demo
            
            return (
              <div key={hour} className="group flex gap-4 min-h-[60px] border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-gray-50 dark:hover:bg-white/[0.01] transition-colors rounded-lg p-2 cursor-pointer" onClick={() => onDateClick(currentDate)}>
                <div className="w-16 text-right text-[10px] font-bold text-gray-400 dark:text-white/20 pt-1">
                  {format(hourDate, 'ha')}
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  {hour === 10 && dayEvents.map(event => (
                    <div 
                      key={event.id}
                      className="p-2 mb-1 rounded-xl bg-paper-light dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm"
                    >
                      <span className="text-sm font-medium text-gray-800 dark:text-white">{event.title}</span>
                    </div>
                  ))}
                  {hour !== 10 && <div className="h-4 w-full bg-gray-50 dark:bg-white/[0.012] rounded animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DayView;
