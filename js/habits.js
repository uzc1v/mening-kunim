/**
 * Habits Tracker Module
 */
const Habits = (() => {
  function getAll() {
    return Storage.get('habits', []);
  }

  function save(habits) {
    Storage.set('habits', habits);
  }

  function generateId() {
    return 'h_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function add(name) {
    const habits = getAll();
    const habit = {
      id: generateId(),
      name: name.trim(),
      history: {}, // { 'YYYY-MM-DD': true }
      createdAt: new Date().toISOString()
    };
    habits.push(habit);
    save(habits);
    return habit;
  }

  function remove(id) {
    save(getAll().filter(h => h.id !== id));
  }

  function toggleToday(id) {
    const habits = getAll();
    const habit = habits.find(h => h.id === id);
    if (!habit) return null;
    const today = new Date().toISOString().slice(0, 10);
    if (habit.history[today]) {
      // Already done — do not allow uncheck easily, or allow toggle off
      delete habit.history[today];
    } else {
      habit.history[today] = true;
    }
    save(habits);
    return habit;
  }

  function isDoneToday(habit) {
    const today = new Date().toISOString().slice(0, 10);
    return !!habit.history[today];
  }

  function getStreak(habit) {
    let streak = 0;
    const d = new Date();
    // If today not done, start from yesterday
    if (!isDoneToday(habit)) {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const key = d.toISOString().slice(0, 10);
      if (habit.history[key]) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getTodayProgress() {
    const habits = getAll();
    if (!habits.length) return { done: 0, total: 0, percent: 0 };
    const done = habits.filter(h => isDoneToday(h)).length;
    return {
      done,
      total: habits.length,
      percent: Math.round((done / habits.length) * 100)
    };
  }

  return {
    getAll, add, remove, toggleToday, isDoneToday, getStreak, getTodayProgress
  };
})();
