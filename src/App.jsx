import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { useCalendar } from './hooks/useCalendar';
import { useEvents } from './hooks/useEvents';
import { useNotes } from './hooks/useNotes';
import { ThemeProvider } from './context/ThemeContext';
import CalendarHeader from './components/CalendarHeader';
import MonthView from './components/MonthView';
import WeekView from './components/WeekView';
import DayView from './components/DayView';
import EventModal from './components/EventModal';

// Asset Imports
import winterImg from './assets/cyber_winter_calendar_1775648349739.png';
import springImg from './assets/cyber_spring_calendar_1775648373160.png';
import summerImg from './assets/cyber_summer_calendar_1775648393857.png';

const ALL_IMAGES = [winterImg, springImg, summerImg];

const AppContent = () => {
  const { 
    currentDate, next, prev, goToToday, 
    view, setView, selectedRange, selectRange 
  } = useCalendar();
  
  const { events, addEvent, deleteEvent } = useEvents();
  const { currentNote, saveNote } = useNotes(currentDate);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [direction, setDirection] = useState(0);
  const [randomImage, setRandomImage] = useState(winterImg);

  // Randomize image on month change
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * ALL_IMAGES.length);
    setRandomImage(ALL_IMAGES[randomIndex]);
  }, [currentDate.getMonth()]);

  const handleNext = () => { setDirection(1); next(); };
  const handlePrev = () => { setDirection(-1); prev(); };

  const variants = {
    enter: (direction) => ({ rotateX: 90, opacity: 0, scale: 0.98 }),
    center: { rotateX: 0, opacity: 1, scale: 1 },
    exit: (direction) => ({ rotateX: -90, opacity: 0, scale: 0.98 }),
  };

  const renderView = () => {
    const commonProps = {
      currentDate,
      events,
      note: currentNote,
      onNoteChange: saveNote,
      onDateClick: (date) => {
        selectRange(date);
        setIsModalOpen(true);
      },
      onDeleteEvent: deleteEvent
    };

    switch (view) {
      case 'month': return <MonthView {...commonProps} />;
      case 'week': return <WeekView {...commonProps} />;
      case 'day': return <DayView {...commonProps} />;
      default: return <MonthView {...commonProps} />;
    }
  };

  return (
    <div className="min-h-screen py-20 px-4 relative flex flex-col items-center bg-wall-light dark:bg-wall-dark transition-colors duration-500">
      <div className="wall-texture" />
      
      <div className="relative mt-20">
        <div className="wall-hook" />
        <div className="spiral-binder">
          {[...Array(12)].map((_, i) => (
             <div key={i} className="spiral-ring w-1.5 h-10" />
          ))}
        </div>

        <div className="calendar-card overflow-hidden">
          <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden bg-gray-100 dark:bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={randomImage}
                src={randomImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-paper-light dark:from-paper-dark via-transparent to-transparent opacity-60" />
          </div>

          <CalendarHeader 
            currentDate={currentDate} 
            onPrev={handlePrev} 
            onNext={handleNext} 
            onToday={goToToday}
            view={view}
            setView={setView}
          />

          <div className="perspective-2000 bg-paper-light dark:bg-paper-dark">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentDate.toString() + view}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="preserve-3d"
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <EventModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addEvent}
        selectedDate={selectedRange.start}
      />

      <footer className="mt-20 py-8 text-center text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400 dark:text-white/10">
        Quantum Calendar v2.1 @ Atharvakandhare
      </footer>
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
