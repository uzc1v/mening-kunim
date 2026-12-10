/**
 * Profile Module
 */
const Profile = (() => {
  function get() {
    return Storage.get('profile', {
      name: 'Foydalanuvchi',
      email: '',
      avatar: null,
      createdAt: new Date().toISOString()
    });
  }

  function update(data) {
    const current = get();
    const next = { ...current, ...data };
    Storage.set('profile', next);
    return next;
  }

  function setAvatar(dataUrl) {
    return update({ avatar: dataUrl });
  }

  function getInitials(name) {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }

  return { get, update, setAvatar, getInitials };
})();
