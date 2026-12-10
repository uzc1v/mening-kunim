/**
 * Pomodoro Timer Module — uses timestamps for accuracy
 */
const Pomodoro = (() => {
  const DURATIONS = {
    focus: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  let mode = 'focus';
  let remaining = DURATIONS.focus;
  let isRunning = false;
  let endTimestamp = null;
  let intervalId = null;
  let sessionsCompleted = 0;
  let onTick = null;
  let onComplete = null;

  function loadStats() {
    const data = Storage.get('pomodoro', { sessions: 0, focusMinutes: 0 });
    sessionsCompleted = data.sessions || 0;
  }

  function saveStats() {
    const data = Storage.get('pomodoro', { sessions: 0, focusMinutes: 0 });
    data.sessions = sessionsCompleted;
    Storage.set('pomodoro', data);
  }

  function getState() {
    if (isRunning && endTimestamp) {
      remaining = Math.max(0, Math.round((endTimestamp - Date.now()) / 1000));
    }
    return {
      mode,
      remaining,
      isRunning,
      sessionsCompleted,
      totalSeconds: DURATIONS[mode]
    };
  }

  function setMode(newMode) {
    if (!DURATIONS[newMode]) return;
    pause();
    mode = newMode;
    remaining = DURATIONS[mode];
    endTimestamp = null;
    if (onTick) onTick(getState());
  }

  function start() {
    if (isRunning) return;
    isRunning = true;
    endTimestamp = Date.now() + remaining * 1000;
    intervalId = setInterval(tick, 250);
    if (onTick) onTick(getState());
  }

  function pause() {
    if (!isRunning) return;
    if (endTimestamp) {
      remaining = Math.max(0, Math.round((endTimestamp - Date.now()) / 1000));
    }
    isRunning = false;
    endTimestamp = null;
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    if (onTick) onTick(getState());
  }

  function resume() {
    if (isRunning || remaining <= 0) return;
    start();
  }

  function reset() {
    pause();
    remaining = DURATIONS[mode];
    endTimestamp = null;
    if (onTick) onTick(getState());
  }

  function tick() {
    if (!endTimestamp) return;
    remaining = Math.max(0, Math.round((endTimestamp - Date.now()) / 1000));
    if (onTick) onTick(getState());
    if (remaining <= 0) {
      complete();
    }
  }

  function complete() {
    pause();
    remaining = 0;
    if (mode === 'focus') {
      sessionsCompleted++;
      const data = Storage.get('pomodoro', { sessions: 0, focusMinutes: 0 });
      data.sessions = sessionsCompleted;
      data.focusMinutes = (data.focusMinutes || 0) + 25;
      Storage.set('pomodoro', data);
    }
    Settings.showNotification(
      Languages.t('pomodoro.sessionComplete'),
      { body: Languages.t('pomodoro.takeBreak') }
    );
    if (onComplete) onComplete(getState());
    if (onTick) onTick(getState());
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function setCallbacks(tickCb, completeCb) {
    onTick = tickCb;
    onComplete = completeCb;
  }

  // Recalculate on visibility change
  document.addEventListener('visibilitychange', () => {
    if (isRunning && endTimestamp) {
      remaining = Math.max(0, Math.round((endTimestamp - Date.now()) / 1000));
      if (remaining <= 0) complete();
      else if (onTick) onTick(getState());
    }
  });

  loadStats();

  return {
    getState, setMode, start, pause, resume, reset,
    formatTime, setCallbacks, DURATIONS
  };
})();
