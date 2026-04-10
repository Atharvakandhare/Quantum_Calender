import { useState, useEffect } from 'react';
import { format } from 'date-fns';

export const useNotes = (currentDate) => {
  const monthKey = format(currentDate, 'yyyy-MM');
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('calendar_notes');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('calendar_notes', JSON.stringify(notes));
  }, [notes]);

  const currentNote = notes[monthKey] || '';

  const saveNote = (content) => {
    setNotes(prev => ({
      ...prev,
      [monthKey]: content
    }));
  };

  return { currentNote, saveNote };
};
