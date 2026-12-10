/**
 * Reminders Module
 */
const Reminders = (() => {
  let checkInterval = null;

  function getAll() {
    return Storage.get('reminders', []);
  }

  function save(list) {
    Storage.set('reminders', list);
  }

  function add(data) {
    const list = getAll();
    const reminder = {
      id: 'r_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title: data.title.trim(),
      datetime: data.datetime, // ISO string
      notified: false,
      createdAt: new Date().toISOString()
    };
    list.push(reminder);
    save(list);
    return reminder;
  }

  function remove(id) {
    save(getAll().filter(r => r.id !== id));
  }

  function check() {
    const now = Date.now();
    const list = getAll();
    let changed = false;
    list.forEach(r => {
      if (!r.notified && new Date(r.datetime).getTime() <= now) {
        Settings.showNotification(Languages.t('reminders.title'), {
          body: r.title
        });
        r.notified = true;
        changed = true;
      }
    });
    if (changed) save(list);
  }

  function startChecking() {
    if (checkInterval) return;
    check();
    checkInterval = setInterval(check, 30000);
  }

  function stopChecking() {
    if (checkInterval) {
      clearInterval(checkInterval);
      checkInterval = null;
    }
  }

  return { getAll, add, remove, check, startChecking, stopChecking };
})();
