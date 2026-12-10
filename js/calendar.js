/**
 * Calendar Module
 */
const Calendar = (() => {
  let currentDate = new Date();
  let viewMode = 'month'; // month | week | day
  let selectedDate = new Date().toISOString().slice(0, 10);

  function getCurrentDate() {
    return new Date(currentDate);
  }

  function setCurrentDate(d) {
    currentDate = new Date(d);
  }

  function getViewMode() {
    return viewMode;
  }

  function setViewMode(mode) {
    viewMode = mode;
  }

  function getSelectedDate() {
    return selectedDate;
  }

  function setSelectedDate(dateStr) {
    selectedDate = dateStr;
  }

  function goToday() {
    currentDate = new Date();
    selectedDate = currentDate.toISOString().slice(0, 10);
  }

  function prev() {
    if (viewMode === 'month') {
      currentDate.setMonth(currentDate.getMonth() - 1);
    } else if (viewMode === 'week') {
      currentDate.setDate(currentDate.getDate() - 7);
    } else {
      currentDate.setDate(currentDate.getDate() - 1);
    }
  }

  function next() {
    if (viewMode === 'month') {
      currentDate.setMonth(currentDate.getMonth() + 1);
    } else if (viewMode === 'week') {
      currentDate.setDate(currentDate.getDate() + 7);
    } else {
      currentDate.setDate(currentDate.getDate() + 1);
    }
  }

  function getMonthGrid() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDow = firstDay.getDay(); // 0=Sun
    const daysInMonth = lastDay.getDate();

    const cells = [];
    // Prev month padding
    const prevMonthLast = new Date(year, month, 0).getDate();
    for (let i = startDow - 1; i >= 0; i--) {
      const d = prevMonthLast - i;
      const date = new Date(year, month - 1, d);
      cells.push({
        date: date.toISOString().slice(0, 10),
        day: d,
        otherMonth: true,
        isToday: false
      });
    }
    // Current month
    const todayStr = new Date().toISOString().slice(0, 10);
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      const dateStr = date.toISOString().slice(0, 10);
      cells.push({
        date: dateStr,
        day: d,
        otherMonth: false,
        isToday: dateStr === todayStr
      });
    }
    // Next month padding
    const remaining = 42 - cells.length;
    for (let d = 1; d <= remaining; d++) {
      const date = new Date(year, month + 1, d);
      cells.push({
        date: date.toISOString().slice(0, 10),
        day: d,
        otherMonth: true,
        isToday: false
      });
    }
    return cells;
  }

  function getWeekDays() {
    const d = new Date(currentDate);
    const day = d.getDay();
    d.setDate(d.getDate() - day);
    const days = [];
    const todayStr = new Date().toISOString().slice(0, 10);
    for (let i = 0; i < 7; i++) {
      const dateStr = d.toISOString().slice(0, 10);
      days.push({
        date: dateStr,
        day: d.getDate(),
        weekday: d.getDay(),
        isToday: dateStr === todayStr,
        month: d.getMonth()
      });
      d.setDate(d.getDate() + 1);
    }
    return days;
  }

  function getTitle() {
    const months = Languages.t('common.months');
    if (viewMode === 'month') {
      return `${months[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
    if (viewMode === 'week') {
      const days = getWeekDays();
      return `${days[0].date} — ${days[6].date}`;
    }
    const monthsArr = Languages.t('common.months');
    return `${currentDate.getDate()} ${monthsArr[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
  }

  return {
    getCurrentDate, setCurrentDate, getViewMode, setViewMode,
    getSelectedDate, setSelectedDate, goToday, prev, next,
    getMonthGrid, getWeekDays, getTitle
  };
})();
