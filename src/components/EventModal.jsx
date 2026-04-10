import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Calendar as CalendarIcon, Type } from 'lucide-react';
import { format } from 'date-fns';

const EventModal = ({ isOpen, onClose, onAdd, selectedDate }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, date: selectedDate });
    setTitle('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md glass-card bg-[#0d0d0f] border-white/10 p-8 shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white">
              <X size={20} />
            </button>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-2xl bg-accent-cyan/10 text-accent-cyan">
                <Plus size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-white leading-none">New Event</h2>
                <p className="text-xs text-white/40 mt-1 uppercase tracking-widest">
                  {selectedDate ? format(selectedDate, 'EEEE, MMMM do') : ''}
                </p>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-white/40">Event Title</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20">
                    <Type size={18} />
                  </div>
                  <input
                    autoFocus
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter activity title..."
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-accent-cyan/30 focus:border-accent-cyan/40 transition-all duration-300"
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-8">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-white/50 hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-accent-cyan text-black font-display font-bold text-sm shadow-lg shadow-accent-cyan/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Create Event
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;
