import { useState, useCallback } from 'react';
import { addMonths, subMonths, addWeeks, subWeeks, addDays, subDays } from 'date-fns';

export const useCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month'); // 'month', 'week', 'day'
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null });

  const next = useCallback(() => {
    if (view === 'month') setCurrentDate(prev => addMonths(prev, 1));
    if (view === 'week') setCurrentDate(prev => addWeeks(prev, 1));
    if (view === 'day') setCurrentDate(prev => addDays(prev, 1));
  }, [view]);

  const prev = useCallback(() => {
    if (view === 'month') setCurrentDate(prev => subMonths(prev, 1));
    if (view === 'week') setCurrentDate(prev => subWeeks(prev, 1));
    if (view === 'day') setCurrentDate(prev => subDays(prev, 1));
  }, [view]);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const selectRange = useCallback((date) => {
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      setSelectedRange({ start: date, end: null });
    } else {
      if (date < selectedRange.start) {
        setSelectedRange({ start: date, end: selectedRange.start });
      } else {
        setSelectedRange({ start: selectedRange.start, end: date });
      }
    }
  }, [selectedRange]);

  const clearRange = useCallback(() => {
    setSelectedRange({ start: null, end: null });
  }, []);

  return {
    currentDate,
    setCurrentDate,
    view,
    setView,
    next,
    prev,
    goToToday,
    selectedRange,
    selectRange,
    clearRange
  };
};
