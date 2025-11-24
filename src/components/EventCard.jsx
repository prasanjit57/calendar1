import React from 'react';
import { formatTime } from '../utils/eventUtils';

// Event type icons mapping
const EVENT_ICONS = {
  meeting: '👥',
  task: '✓',
  deadline: '🎯',
  focus: '🎯',
  call: '📞',
  review: '📋',
  default: '📅'
};

// Determine event type from title or description (you can enhance this logic)
const getEventType = (event) => {
  const title = event.title.toLowerCase();
  const description = (event.description || '').toLowerCase();
  
  if (title.includes('meeting') || title.includes('call') || description.includes('meeting')) {
    return 'meeting';
  }
  if (title.includes('deadline') || title.includes('due')) {
    return 'deadline';
  }
  if (title.includes('review') || title.includes('check')) {
    return 'review';
  }
  if (title.includes('task') || title.includes('work')) {
    return 'task';
  }
  if (title.includes('focus') || title.includes('deep work')) {
    return 'focus';
  }
  
  return 'task'; // default type
};

const EventCard = ({ event, isConflicting, conflictDepth = 0, onClick }) => {
  const eventType = getEventType(event);
  const icon = EVENT_ICONS[eventType] || EVENT_ICONS.default;
  const depthClass = conflictDepth > 0 ? `depth-${conflictDepth}` : '';

  return (
    <div 
      className={`event-card type-${eventType} ${isConflicting ? 'event-conflict' : ''} ${depthClass}`}
      onClick={() => onClick(event)}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick(event);
        }
      }}
    >
      <div className="event-icon">
        {icon}
      </div>
      
      <div className="event-content">
        <div className="event-time">
          {formatTime(event.startTime)}
        </div>
        <div className="event-title">{event.title}</div>
      </div>
      
      {isConflicting && conflictDepth === 0 && (
        <div className="conflict-count" title="Multiple conflicting events">
          !
        </div>
      )}
    </div>
  );
};

export default EventCard;
