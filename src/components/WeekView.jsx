import React from 'react';
import { 
  startOfWeek, endOfWeek, eachDayOfInterval, 
  isSameDay, format, isToday, addHours, startOfDay
} from 'date-fns';

const WeekView = ({ currentDate, events, note, onNoteChange, onDateClick, onDeleteEvent }) => {
  const startDate = startOfWeek(currentDate);
  const endDate = endOfWeek(currentDate);
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex flex-col md:flex-row min-h-[500px]">
      {/* Integrated Notes Sidebar */}
      <div className="w-full md:w-1/3 p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200 dark:border-white/5 bg-gray-50/30 dark:bg-white/[0.01]">
        <h3 className="text-sm font-display font-bold text-accent-blue dark:text-accent-light-blue uppercase tracking-widest mb-4">
          Weekly Notes
        </h3>
        <textarea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder="Notes for this week..."
          className="w-full h-[300px] md:h-full bg-transparent border-none focus:ring-0 text-gray-700 dark:text-white/70 p-0 ruled-lines resize-none overflow-hidden"
          style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, rgba(0,0,0,0.05) 39px, rgba(0,0,0,0.05) 40px)' }}
        />
      </div>

      {/* Week Grid Section */}
      <div className="flex-1 overflow-auto max-h-[600px]">
        <div className="sticky top-0 z-10 grid grid-cols-[60px_repeat(7,1fr)] bg-paper-light dark:bg-paper-dark border-b border-gray-100 dark:border-white/5">
          <div className="py-4 border-r border-gray-100 dark:border-white/5"></div>
          {days.map(day => (
            <div key={day.toString()} className="py-4 text-center border-r border-gray-100 dark:border-white/5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-white/30">{format(day, 'EEE')}</p>
              <p className={`text-lg font-display font-bold ${isToday(day) ? 'text-accent-blue dark:text-accent-light-blue' : 'text-gray-800 dark:text-white'}`}>
                {format(day, 'd')}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[60px_repeat(7,1fr)]">
          {hours.map(hour => (
            <React.Fragment key={hour}>
              <div className="h-16 text-[10px] text-right pr-2 pt-2 text-gray-400 dark:text-white/20 border-r border-gray-100 dark:border-white/5">
                {format(addHours(startOfDay(new Date()), hour), 'ha')}
              </div>
              {days.map(day => {
                const hourDate = addHours(startOfDay(day), hour);
                const dayEvents = events.filter(e => isSameDay(new Date(e.date), day)); // Simplified for this prototype
                
                return (
                  <div 
                    key={day.toString() + hour}
                    onClick={() => onDateClick(day)}
                    className="h-16 border-r border-b border-gray-100 dark:border-white/5 transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.01] cursor-pointer"
                  >
                    {/* Simplified: Show events in the top of the day since I don't store time yet */}
                    {hour === 9 && dayEvents.map(event => (
                      <div 
                        key={event.id}
                        className="m-1 p-1 text-[8px] rounded bg-accent-blue/10 text-accent-blue border border-accent-blue/20"
                      >
                        {event.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeekView;
