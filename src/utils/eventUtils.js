import dayjs from 'dayjs';

export const getEventsForDate = (events, dateString) => {
  return events.filter(event => event.date === dateString);
};

export const checkEventConflict = (event1, event2) => {
  if (event1.date !== event2.date) return false;
  
  const start1 = parseTime(event1.startTime);
  const end1 = parseTime(event1.endTime);
  const start2 = parseTime(event2.startTime);
  const end2 = parseTime(event2.endTime);
  
  return (start1 < end2 && end1 > start2);
};

export const findConflictingEvents = (events, dateString) => {
  const dayEvents = getEventsForDate(events, dateString);
  const conflicts = [];
  
  for (let i = 0; i < dayEvents.length; i++) {
    for (let j = i + 1; j < dayEvents.length; j++) {
      if (checkEventConflict(dayEvents[i], dayEvents[j])) {
        const conflictKey = `${dateString}-${i}-${j}`;
        conflicts.push({
          key: conflictKey,
          events: [dayEvents[i], dayEvents[j]]
        });
      }
    }
  }
  
  return conflicts;
};

export const parseTime = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
};

export const formatTime = (timeString) => {
  return dayjs(`2000-01-01 ${timeString}`).format('h:mm A');
};

export const getEventDuration = (startTime, endTime) => {
  const start = parseTime(startTime);
  const end = parseTime(endTime);
  const durationMinutes = end - start;
  
  if (durationMinutes < 60) {
    return `${durationMinutes} min`;
  }
  
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  
  if (minutes === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${minutes}m`;
};
