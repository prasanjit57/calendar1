import React from 'react';
import { formatTime, getEventDuration } from '../utils/eventUtils';
import { formatDate } from '../utils/dateUtils';

const Sidebar = ({ selectedEvent, onClose }) => {
  if (!selectedEvent) return null;

  // Determine event type for styling
  const getEventType = (event) => {
    const title = event.title.toLowerCase();
    if (title.includes('meeting') || title.includes('call')) return 'meeting';
    if (title.includes('deadline') || title.includes('due')) return 'deadline';
    if (title.includes('task') || title.includes('work')) return 'task';
    if (title.includes('focus')) return 'focus';
    return 'task';
  };

  const eventType = getEventType(selectedEvent);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Event Details</h2>
        <button 
          className="close-btn" 
          onClick={onClose} 
          aria-label="Close sidebar"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path 
              d="M18 6L6 18M6 6L18 18" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      
      <div className="sidebar-content">
        <div className={`event-detail-card type-${eventType}`}>
          <h3 className="event-detail-title">{selectedEvent.title}</h3>
          
          <div className="event-detail-row">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path 
                d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" 
                stroke="currentColor" 
                strokeWidth="1.5"
              />
              <path 
                d="M10 6V10L13 13" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div className="event-detail-label">Time</div>
              <div className="event-detail-value">
                {formatTime(selectedEvent.startTime)} - {formatTime(selectedEvent.endTime)}
              </div>
              <div className="event-detail-sublabel">
                Duration: {getEventDuration(selectedEvent.startTime, selectedEvent.endTime)}
              </div>
            </div>
          </div>
          
          <div className="event-detail-row">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect 
                x="3" 
                y="4" 
                width="14" 
                height="14" 
                rx="2" 
                stroke="currentColor" 
                strokeWidth="1.5"
              />
              <path 
                d="M3 8H17M7 2V4M13 2V4" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div className="event-detail-label">Date</div>
              <div className="event-detail-value">
                {formatDate(selectedEvent.date, 'dddd, MMMM D, YYYY')}
              </div>
            </div>
          </div>
          
          {selectedEvent.description && (
            <div className="event-detail-row">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path 
                  d="M3 6C3 4.89543 3.89543 4 5 4H15C16.1046 4 17 4.89543 17 6V14C17 15.1046 16.1046 16 15 16H5C3.89543 16 3 15.1046 3 14V6Z" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                />
                <path 
                  d="M6 8H14M6 11H11" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <div className="event-detail-label">Description</div>
                <div className="event-detail-value">{selectedEvent.description}</div>
              </div>
            </div>
          )}
          
          {selectedEvent.location && (
            <div className="event-detail-row">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path 
                  d="M10 10C11.1046 10 12 9.10457 12 8C12 6.89543 11.1046 6 10 6C8.89543 6 8 6.89543 8 8C8 9.10457 8.89543 10 10 10Z" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                />
                <path 
                  d="M10 18C10 18 16 12.4183 16 8C16 4.68629 13.3137 2 10 2C6.68629 2 4 4.68629 4 8C4 12.4183 10 18 10 18Z" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                />
              </svg>
              <div>
                <div className="event-detail-label">Location</div>
                <div className="event-detail-value">{selectedEvent.location}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
