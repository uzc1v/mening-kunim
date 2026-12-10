/**
 * Smart Planner (AI Planner without API)
 * Rule-based schedule generator
 */
const AIPlanner = (() => {
  /**
   * Generate a daily schedule based on user inputs
   * @param {Object} input
   * @param {string} input.goals - free text goals
   * @param {number} input.freeHours - available hours
   * @param {string} input.important - important tasks text
   * @param {string} input.breaks - break preferences
   */
  function generate(input) {
    const freeHours = Math.max(1, Math.min(14, Number(input.freeHours) || 8));
    const goals = parseItems(input.goals);
    const important = parseItems(input.important);
    const breakPref = (input.breaks || '').toLowerCase();

    // Combine and prioritize
    const tasks = [];
    important.forEach((t, i) => {
      tasks.push({ title: t, priority: 'high', duration: estimateDuration(t, freeHours, important.length + goals.length) });
    });
    goals.forEach((t, i) => {
      if (!important.some(im => im.toLowerCase() === t.toLowerCase())) {
        tasks.push({ title: t, priority: i < 2 ? 'medium' : 'low', duration: estimateDuration(t, freeHours, important.length + goals.length) });
      }
    });

    if (!tasks.length) {
      tasks.push({ title: 'Plan your day', priority: 'medium', duration: 60 });
    }

    // Normalize durations to fit free time (with breaks)
    const breakMinutes = breakPref.includes('15') ? 15 : breakPref.includes('5') ? 5 : 10;
    const breakEvery = 90; // work block before break
    let totalWork = tasks.reduce((s, t) => s + t.duration, 0);
    const availableMinutes = freeHours * 60;
    // Reserve ~15% for breaks
    const workBudget = Math.floor(availableMinutes * 0.85);
    if (totalWork > workBudget) {
      const scale = workBudget / totalWork;
      tasks.forEach(t => { t.duration = Math.max(15, Math.round(t.duration * scale)); });
    }

    // Build schedule starting from 9:00 or current hour + 1
    const now = new Date();
    let hour = now.getHours() >= 8 && now.getHours() < 20 ? now.getHours() + 1 : 9;
    let minute = 0;
    const schedule = [];
    let workAccum = 0;

    tasks.forEach((task, idx) => {
      const startH = hour;
      const startM = minute;
      const end = addMinutes(hour, minute, task.duration);
      schedule.push({
        type: 'task',
        title: task.title,
        priority: task.priority,
        start: formatTime(startH, startM),
        end: formatTime(end.h, end.m),
        duration: task.duration
      });
      hour = end.h;
      minute = end.m;
      workAccum += task.duration;

      // Insert break after work blocks
      if (workAccum >= breakEvery && idx < tasks.length - 1) {
        const bEnd = addMinutes(hour, minute, breakMinutes);
        schedule.push({
          type: 'break',
          title: Languages.t('aiPlanner.break'),
          start: formatTime(hour, minute),
          end: formatTime(bEnd.h, bEnd.m),
          duration: breakMinutes
        });
        hour = bEnd.h;
        minute = bEnd.m;
        workAccum = 0;
      }
    });

    return schedule;
  }

  function parseItems(text) {
    if (!text || !text.trim()) return [];
    return text
      .split(/[,;\n]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
      .slice(0, 10);
  }

  function estimateDuration(title, freeHours, count) {
    const base = Math.floor((freeHours * 60 * 0.8) / Math.max(count, 1));
    const lower = title.toLowerCase();
    if (lower.includes('meet') || lower.includes('uchrash') || lower.includes('встреч')) return Math.min(60, base);
    if (lower.includes('read') || lower.includes('o\'qi') || lower.includes('чита')) return Math.min(45, base);
    if (lower.includes('sport') || lower.includes('run') || lower.includes('спорт')) return Math.min(60, base);
    return Math.max(25, Math.min(90, base));
  }

  function addMinutes(h, m, mins) {
    let total = h * 60 + m + mins;
    return { h: Math.floor(total / 60) % 24, m: total % 60 };
  }

  function formatTime(h, m) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  function applyToTasks(schedule, dateStr) {
    const date = dateStr || new Date().toISOString().slice(0, 10);
    const created = [];
    schedule.filter(s => s.type === 'task').forEach(s => {
      const task = Tasks.add({
        title: s.title,
        date,
        startTime: s.start,
        endTime: s.end,
        priority: s.priority || 'medium',
        category: 'other'
      });
      created.push(task);
    });
    return created;
  }

  return { generate, applyToTasks };
})();
