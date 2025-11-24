import React from 'react';
import { isToday } from '../utils/dateUtils';
import { getEventsForDate, findConflictingEvents } from '../utils/eventUtils';
import EventCard from './EventCard';

const CalendarGrid = ({ days, events, onEventClick }) => {
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const getConflictingEventIds = (dateString) => {
    const conflicts = findConflictingEvents(events, dateString);
    const conflictingIds = new Set();
    
    conflicts.forEach(conflict => {
      conflict.events.forEach(event => {
        conflictingIds.add(event.id);
      });
    });
    
    return conflictingIds;
  };

  const getConflictDepth = (eventId, dateEvents, conflictingIds) => {
    if (!conflictingIds.has(eventId)) return 0;
    
    const eventIndex = dateEvents.findIndex(e => e.id === eventId);
    const conflictingBefore = dateEvents
      .slice(0, eventIndex)
      .filter(e => conflictingIds.has(e.id));
    
    return Math.min(conflictingBefore.length, 2);
  };

  return (
    <div className="calendar-grid">
      <div className="weekday-header">
        {weekDays.map((day) => (
          <div key={day} className="weekday-cell">
            {day}
          </div>
        ))}
      </div>
      
      <div className="days-grid">
        {days.map((dayObj, index) => {
          const dayEvents = getEventsForDate(events, dayObj.date);
          const conflictingIds = getConflictingEventIds(dayObj.date);
          const hasConflicts = conflictingIds.size > 0;
          const visibleEvents = dayEvents.slice(0, 3);
          const hiddenCount = Math.max(0, dayEvents.length - 3);
          
          return (
            <div 
              key={`${dayObj.date}-${index}`}
              className={`day-cell ${!dayObj.isCurrentMonth ? 'other-month' : ''} ${isToday(dayObj.date) ? 'today' : ''}`}
            >
              <div className="day-number">
                <span>{dayObj.day}</span>
                {hasConflicts && (
                  <span className="conflict-indicator" title="Has conflicting events">
                    ⚠️
                  </span>
                )}
              </div>
              
              <div className="day-events">
                {visibleEvents.map((event) => {
                  const depth = getConflictDepth(event.id, dayEvents, conflictingIds);
                  
                  return (
                    <EventCard 
                      key={event.id}
                      event={event}
                      isConflicting={conflictingIds.has(event.id)}
                      conflictDepth={depth}
                      onClick={onEventClick}
                    />
                  );
                })}
                
                {hiddenCount > 0 && (
                  <div className="more-events" title={`${hiddenCount} more events`}>
                    +{hiddenCount} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
