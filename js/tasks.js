/**
 * Tasks Module — CRUD, filter, search
 */
const Tasks = (() => {
  function getAll() {
    return Storage.get('tasks', []);
  }

  function save(tasks) {
    Storage.set('tasks', tasks);
  }

  function generateId() {
    return 't_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function add(taskData) {
    const tasks = getAll();
    const task = {
      id: generateId(),
      title: taskData.title.trim(),
      description: (taskData.description || '').trim(),
      date: taskData.date || new Date().toISOString().slice(0, 10),
      startTime: taskData.startTime || '',
      endTime: taskData.endTime || '',
      priority: taskData.priority || 'medium',
      category: taskData.category || 'other',
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    tasks.push(task);
    save(tasks);
    return task;
  }

  function update(id, updates) {
    const tasks = getAll();
    const idx = tasks.findIndex(t => t.id === id);
    if (idx === -1) return null;
    tasks[idx] = { ...tasks[idx], ...updates };
    if (updates.completed === true && !tasks[idx].completedAt) {
      tasks[idx].completedAt = new Date().toISOString();
    }
    if (updates.completed === false) {
      tasks[idx].completedAt = null;
    }
    save(tasks);
    return tasks[idx];
  }

  function remove(id) {
    const tasks = getAll().filter(t => t.id !== id);
    save(tasks);
    return true;
  }

  function toggleComplete(id) {
    const tasks = getAll();
    const task = tasks.find(t => t.id === id);
    if (!task) return null;
    return update(id, { completed: !task.completed });
  }

  function getByDate(dateStr) {
    return getAll().filter(t => t.date === dateStr);
  }

  function getToday() {
    const today = new Date().toISOString().slice(0, 10);
    return getByDate(today);
  }

  function filter(opts = {}) {
    let list = getAll();
    if (opts.status === 'active') list = list.filter(t => !t.completed);
    if (opts.status === 'completed') list = list.filter(t => t.completed);
    if (opts.priority) list = list.filter(t => t.priority === opts.priority);
    if (opts.category) list = list.filter(t => t.category === opts.category);
    if (opts.date) list = list.filter(t => t.date === opts.date);
    if (opts.search) {
      const q = opts.search.toLowerCase();
      list = list.filter(t =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
      );
    }
    // Sort: incomplete first, then by priority, then by date
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    list.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (priorityOrder[a.priority] || 1) - (priorityOrder[b.priority] || 1);
    });
    return list;
  }

  function getStats() {
    const all = getAll();
    const today = new Date().toISOString().slice(0, 10);
    const todayTasks = all.filter(t => t.date === today);
    const completed = all.filter(t => t.completed);
    const todayCompleted = todayTasks.filter(t => t.completed);

    // Week
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const weekCompleted = completed.filter(t => {
      if (!t.completedAt) return false;
      return new Date(t.completedAt) >= weekStart;
    });

    // Month
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthCompleted = completed.filter(t => {
      if (!t.completedAt) return false;
      return new Date(t.completedAt) >= monthStart;
    });

    return {
      total: all.length,
      completed: completed.length,
      pending: all.filter(t => !t.completed).length,
      todayTotal: todayTasks.length,
      todayCompleted: todayCompleted.length,
      todayPending: todayTasks.filter(t => !t.completed).length,
      weekCompleted: weekCompleted.length,
      monthCompleted: monthCompleted.length,
      completionRate: all.length ? Math.round((completed.length / all.length) * 100) : 0,
      todayProgress: todayTasks.length ? Math.round((todayCompleted.length / todayTasks.length) * 100) : 0
    };
  }

  function getDailyActivity(days = 14) {
    const result = [];
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const dayTasks = getByDate(dateStr);
      const completed = dayTasks.filter(t => t.completed).length;
      result.push({
        date: dateStr,
        label: dateStr.slice(5),
        total: dayTasks.length,
        completed
      });
    }
    return result;
  }

  return {
    getAll, add, update, remove, toggleComplete,
    getByDate, getToday, filter, getStats, getDailyActivity
  };
})();
