import { useState, useEffect } from 'react';

export const useEvents = () => {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('calendar_events');
    return saved ? JSON.parse(saved).map(e => ({ ...e, date: new Date(e.date) })) : [];
  });

  useEffect(() => {
    localStorage.setItem('calendar_events', JSON.stringify(events));
  }, [events]);

  const addEvent = (event) => {
    setEvents(prev => [...prev, { ...event, id: crypto.randomUUID() }]);
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const updateEvent = (updatedEvent) => {
    setEvents(prev => prev.map(e => (e.id === updatedEvent.id ? updatedEvent : e)));
  };

  return { events, addEvent, deleteEvent, updateEvent };
};
