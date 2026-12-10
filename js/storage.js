/**
 * Storage Module — LocalStorage management, export/import
 */
const Storage = (() => {
  const KEYS = {
    tasks: 'mk_tasks',
    habits: 'mk_habits',
    reminders: 'mk_reminders',
    profile: 'mk_profile',
    settings: 'mk_settings',
    theme: 'mk_theme',
    language: 'mk_language',
    pomodoro: 'mk_pomodoro'
  };

  function get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(KEYS[key] || key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      console.error('Storage get error:', e);
      return fallback;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(KEYS[key] || key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  }

  function remove(key) {
    localStorage.removeItem(KEYS[key] || key);
  }

  function getAll() {
    return {
      tasks: get('tasks', []),
      habits: get('habits', []),
      reminders: get('reminders', []),
      profile: get('profile', {
        name: 'Foydalanuvchi',
        email: '',
        avatar: null,
        createdAt: new Date().toISOString()
      }),
      settings: get('settings', {
        notifications: true,
        sound: true
      }),
      theme: get('theme', 'light'),
      language: get('language', 'uz'),
      pomodoro: get('pomodoro', { sessions: 0, focusMinutes: 0 })
    };
  }

  function exportData() {
    const data = getAll();
    data.exportedAt = new Date().toISOString();
    data.version = '1.0';
    return JSON.stringify(data, null, 2);
  }

  function importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid JSON structure');
      }
      // Validate essential fields
      if (data.tasks && !Array.isArray(data.tasks)) throw new Error('Invalid tasks');
      if (data.habits && !Array.isArray(data.habits)) throw new Error('Invalid habits');

      if (data.tasks) set('tasks', data.tasks);
      if (data.habits) set('habits', data.habits);
      if (data.reminders) set('reminders', data.reminders);
      if (data.profile) set('profile', data.profile);
      if (data.settings) set('settings', data.settings);
      if (data.theme) set('theme', data.theme);
      if (data.language) set('language', data.language);
      if (data.pomodoro) set('pomodoro', data.pomodoro);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  function clearAll() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
  }

  return { get, set, remove, getAll, exportData, importData, clearAll, KEYS };
})();
