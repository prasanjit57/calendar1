import React from 'react';
import { getMonthName } from '../utils/dateUtils';

const CalendarHeader = ({ year, month, onPrevMonth, onNextMonth, onToday }) => {
  return (
    <div className="calendar-header">
      <div className="header-left">
        <h1 className="calendar-title">
          {getMonthName(month)} {year}
        </h1>
        <button className="today-btn" onClick={onToday}>
          Today
        </button>
      </div>
      
      <div className="header-right">
        <button 
          className="nav-btn" 
          onClick={onPrevMonth} 
          aria-label="Previous month"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path 
              d="M12.5 5L7.5 10L12.5 15" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
        
        <button 
          className="nav-btn" 
          onClick={onNextMonth} 
          aria-label="Next month"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path 
              d="M7.5 5L12.5 10L7.5 15" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
