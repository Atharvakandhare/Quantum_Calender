import React from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, isSameMonth, isSameDay, format, isToday
} from 'date-fns';

const MonthView = ({ currentDate, events, note, onNoteChange, onDateClick, onDeleteEvent }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return (
    <div className="flex flex-col md:flex-row min-h-[500px]">
      {/* Integrated Monthly Notes Section (Left side in Desktop) */}
      <div className="w-full md:w-1/3 p-6 md:p-8 border-b md:border-b-0 md:border-r border-cal-border bg-gray-50/30 dark:bg-white/[0.01]">
        <h3 className="text-sm font-display font-bold text-accent-blue dark:text-accent-light-blue uppercase tracking-widest mb-4">
          Notes
        </h3>
        <textarea
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder="Jot down this month's reminders..."
          className="w-full h-[300px] md:h-full bg-transparent border-none focus:ring-0 text-cal-main p-0 ruled-lines resize-none overflow-hidden placeholder:text-cal-muted opacity-80"
        />
      </div>

      {/* Date Grid Section (Right side) */}
      <div className="flex-1 p-4 md:p-6">
        <div className="grid grid-cols-7 mb-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
            <div key={d} className="text-center text-[10px] font-display font-bold uppercase tracking-wider text-cal-muted">
              {d}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 border-t border-l border-cal-border">
          {days.map((day) => {
            const dayEvents = events.filter(e => isSameDay(new Date(e.date), day));
            const isCurrentMonth = isSameMonth(day, monthStart);
            
            return (
              <div 
                key={day.toString()} 
                className={`min-h-[70px] md:min-h-[90px] p-2 border-r border-b border-cal-border transition-colors cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.02] ${
                  !isCurrentMonth ? 'opacity-20' : ''
                }`}
                onClick={() => onDateClick(day)}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-medium ${
                    isToday(day) 
                      ? 'bg-accent-blue text-white w-5 h-5 flex items-center justify-center rounded-full' 
                      : 'text-cal-main'
                  }`}>
                    {format(day, 'd')}
                  </span>
                </div>
                
                <div className="space-y-1">
                  {dayEvents.map(event => (
                    <div 
                      key={event.id}
                      className="group flex justify-between items-center px-1.5 py-0.5 text-[9px] rounded bg-accent-blue/5 dark:bg-accent-blue/10 text-accent-blue dark:text-accent-light-blue border border-accent-blue/10"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="truncate">{event.title}</span>
                      <button 
                        onClick={() => onDeleteEvent(event.id)}
                        className="opacity-0 group-hover:opacity-100 font-bold ml-1"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MonthView;
