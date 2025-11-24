import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import Sidebar from './Sidebar';
import { getDaysInMonth } from '../utils/dateUtils';
import eventsData from '../data/events.json';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [days, setDays] = useState([]);
  const [events] = useState(eventsData);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const year = currentDate.year();
    const month = currentDate.month();
    const calendarDays = getDaysInMonth(year, month);
    setDays(calendarDays);
  }, [currentDate]);

  const handlePrevMonth = () => {
    setCurrentDate(currentDate.subtract(1, 'month'));
  };

  const handleNextMonth = () => {
    setCurrentDate(currentDate.add(1, 'month'));
  };

  const handleToday = () => {
    setCurrentDate(dayjs());
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseSidebar = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="calendar-container">
      <CalendarHeader
        year={currentDate.year()}
        month={currentDate.month()}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onToday={handleToday}
      />
      
      <div className="calendar-body">
        <CalendarGrid 
          days={days}
          events={events}
          onEventClick={handleEventClick}
        />
        
        {selectedEvent && (
          <Sidebar 
            selectedEvent={selectedEvent}
            onClose={handleCloseSidebar}
          />
        )}
      </div>
    </div>
  );
};

export default Calendar;
