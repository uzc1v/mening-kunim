/**
 * Settings Module — Theme, notifications, data management
 */
const Settings = (() => {
  function initTheme() {
    const theme = Storage.get('theme', 'light');
    document.documentElement.setAttribute('data-theme', theme);
    return theme;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    Storage.set('theme', next);
    return next;
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    Storage.set('theme', theme);
  }

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function requestNotificationPermission() {
    if (!('Notification' in window)) return Promise.resolve('unsupported');
    if (Notification.permission === 'granted') return Promise.resolve('granted');
    if (Notification.permission === 'denied') return Promise.resolve('denied');
    return Notification.requestPermission();
  }

  function showNotification(title, options = {}) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const settings = Storage.get('settings', { notifications: true });
    if (!settings.notifications) return;
    try {
      new Notification(title, {
        icon: '',
        badge: '',
        ...options
      });
    } catch (e) {
      console.warn('Notification error:', e);
    }
  }

  function getSettings() {
    return Storage.get('settings', { notifications: true, sound: true });
  }

  function updateSettings(partial) {
    const current = getSettings();
    const next = { ...current, ...partial };
    Storage.set('settings', next);
    return next;
  }

  return {
    initTheme,
    toggleTheme,
    setTheme,
    getTheme,
    requestNotificationPermission,
    showNotification,
    getSettings,
    updateSettings
  };
})();
