import React from 'react';
import { StickyNote, Save } from 'lucide-react';
import { format } from 'date-fns';

const NotesSidebar = ({ currentDate, note, onSave }) => {
  return (
    <div className="flex flex-col h-full glass-card bg-white/5 border-white/10 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-accent-purple/10 text-accent-purple">
          <StickyNote size={20} />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-white/90 leading-none">Notes</h2>
          <p className="text-xs text-white/40 mt-1 uppercase tracking-widest">{format(currentDate, 'MMMM yyyy')}</p>
        </div>
      </div>
      
      <textarea
        value={note}
        onChange={(e) => onSave(e.target.value)}
        placeholder={`Add goals, reminders, or general memos for ${format(currentDate, 'MMMM')}...`}
        className="flex-1 w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-accent-purple/30 focus:border-accent-purple/40 resize-none transition-all duration-300"
      />
      
      <div className="mt-4 flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-widest">
        <Save size={12} />
        <span>Auto-saving to LocalStorage</span>
      </div>
    </div>
  );
};

export default NotesSidebar;
