import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';

dayjs.extend(isBetween);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

export const getDaysInMonth = (year, month) => {
  // month is 0-indexed (0 = Jan, 11 = Dec)
  const firstDay = dayjs().year(year).month(month).date(1);
  const daysInMonth = firstDay.daysInMonth();
  const startDayOfWeek = firstDay.day();
  
  const days = [];
  
  // Previous month's trailing days
  const prevMonth = firstDay.subtract(1, 'month');
  const prevMonthDays = prevMonth.daysInMonth();
  
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const date = prevMonth.date(prevMonthDays - i);
    days.push({
      day: prevMonthDays - i,
      month: date.month(),
      year: date.year(),
      isCurrentMonth: false,
      date: date.format('YYYY-MM-DD')
    });
  }
  
  // Current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = firstDay.date(day);
    days.push({
      day,
      month: date.month(),
      year: date.year(),
      isCurrentMonth: true,
      date: date.format('YYYY-MM-DD')
    });
  }
  
  // Next month's leading days
  const remainingDays = 42 - days.length;
  const nextMonth = firstDay.add(1, 'month');
  
  for (let day = 1; day <= remainingDays; day++) {
    const date = nextMonth.date(day);
    days.push({
      day,
      month: date.month(),
      year: date.year(),
      isCurrentMonth: false,
      date: date.format('YYYY-MM-DD')
    });
  }
  
  return days;
};


export const isToday = (dateString) => {
  return dayjs(dateString).isSame(dayjs(), 'day');
};

export const formatDate = (dateString, format = 'MMM DD, YYYY') => {
  return dayjs(dateString).format(format);
};

export const getMonthName = (month) => {
  return dayjs().month(month).format('MMMM');
};

export const getCurrentDate = () => {
  return dayjs().format('YYYY-MM-DD');
};
