/**
 * MENING KUNIM — Main Application Controller
 */
const App = (() => {
  let currentPage = 'dashboard';
  let taskFilters = { status: 'all', search: '', priority: '', category: '' };

  // ========== UTILITIES ==========
  function $(sel, ctx = document) { return ctx.querySelector(sel); }
  function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

  function toast(message, type = 'info') {
    const container = $('#toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="toast-message">${escapeHtml(message)}</span><button class="toast-close">×</button>`;
    container.appendChild(el);
    const close = () => {
      el.style.animation = 'toastOut 0.25s ease forwards';
      setTimeout(() => el.remove(), 250);
    };
    el.querySelector('.toast-close').onclick = close;
    setTimeout(close, 3500);
  }

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  function openModal(title, bodyHtml, footerHtml = '') {
    $('#modal-title').textContent = title;
    $('#modal-body').innerHTML = bodyHtml;
    $('#modal-footer').innerHTML = footerHtml;
    $('#modal-overlay').classList.remove('hidden');
  }

  function closeModal() {
    $('#modal-overlay').classList.add('hidden');
  }

  function confirmDialog(message, onConfirm) {
    openModal(
      Languages.t('common.confirm'),
      `<p>${escapeHtml(message)}</p>`,
      `<button class="btn btn-secondary" id="confirm-no">${Languages.t('common.no')}</button>
       <button class="btn btn-danger" id="confirm-yes">${Languages.t('common.yes')}</button>`
    );
    $('#confirm-no').onclick = closeModal;
    $('#confirm-yes').onclick = () => { closeModal(); onConfirm(); };
  }

  // ========== NAVIGATION ==========
  function navigate(page) {
    if (page === 'more') {
      // Open sidebar on mobile
      openSidebar();
      return;
    }
    currentPage = page;
    $$('.nav-item, .bottom-nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.page === page);
    });
    // Bottom nav: more pages highlight "more" loosely
    const bottomPages = ['dashboard', 'tasks', 'calendar', 'pomodoro'];
    $$('.bottom-nav-item').forEach(el => {
      if (el.dataset.page === 'more') {
        el.classList.toggle('active', !bottomPages.includes(page));
      }
    });
    const titles = {
      dashboard: 'nav.dashboard',
      tasks: 'nav.tasks',
      calendar: 'nav.calendar',
      statistics: 'nav.statistics',
      pomodoro: 'nav.pomodoro',
      habits: 'nav.habits',
      'ai-planner': 'nav.aiPlanner',
      profile: 'nav.profile',
      settings: 'nav.settings'
    };
    $('#page-title').textContent = Languages.t(titles[page] || 'nav.dashboard');
    closeSidebar();
    renderPage();
  }

  function openSidebar() {
    $('#sidebar').classList.add('open');
    let backdrop = $('.sidebar-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'sidebar-backdrop';
      document.body.appendChild(backdrop);
      backdrop.onclick = closeSidebar;
    }
    backdrop.classList.add('visible');
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    const backdrop = $('.sidebar-backdrop');
    if (backdrop) backdrop.classList.remove('visible');
  }

  // ========== RENDER PAGES ==========
  function renderPage() {
    Statistics.destroyChart();
    const content = $('#content');
    content.innerHTML = '';
    content.className = 'content page-enter';
    switch (currentPage) {
      case 'dashboard': renderDashboard(content); break;
      case 'tasks': renderTasks(content); break;
      case 'calendar': renderCalendar(content); break;
      case 'statistics': renderStatistics(content); break;
      case 'pomodoro': renderPomodoro(content); break;
      case 'habits': renderHabits(content); break;
      case 'ai-planner': renderAIPlanner(content); break;
      case 'profile': renderProfile(content); break;
      case 'settings': renderSettings(content); break;
      default: renderDashboard(content);
    }
    Languages.applyTranslations();
    updateSidebarUser();
  }

  // ----- DASHBOARD -----
  function renderDashboard(container) {
    const profile = Profile.get();
    const stats = Tasks.getStats();
    const hour = new Date().getHours();
    let greetKey = 'greeting.morning';
    if (hour >= 12 && hour < 17) greetKey = 'greeting.afternoon';
    else if (hour >= 17 && hour < 22) greetKey = 'greeting.evening';
    else if (hour >= 22 || hour < 5) greetKey = 'greeting.night';

    const today = new Date();
    const months = Languages.t('common.months');
    const days = Languages.t('common.days');
    const dateStr = `${days[today.getDay()]}, ${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;

    const todayTasks = Tasks.getToday();

    container.innerHTML = `
      <div class="greeting-section">
        <h1 class="greeting-title">${Languages.t(greetKey)}, ${escapeHtml(profile.name)}!</h1>
        <p class="greeting-date">${dateStr}</p>
        <p class="motivation">${Languages.getMotivation()}</p>
      </div>

      <div class="grid-3 mb-16">
        <div class="card stat-card">
          <div class="stat-value">${stats.todayCompleted}</div>
          <div class="stat-label">${Languages.t('dashboard.completed')}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.todayPending}</div>
          <div class="stat-label">${Languages.t('dashboard.pending')}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.todayProgress}%</div>
          <div class="stat-label">${Languages.t('dashboard.progress')}</div>
        </div>
      </div>

      <div class="card mb-16">
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${stats.todayProgress}%"></div>
        </div>
      </div>

      <div class="quick-add">
        <input type="text" class="form-input" id="quick-task-input" placeholder="${Languages.t('dashboard.quickAdd')}" data-i18n-placeholder="dashboard.quickAdd">
        <button class="btn btn-primary" id="quick-add-btn">${Languages.t('dashboard.add')}</button>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">${Languages.t('dashboard.schedule')}</span>
        </div>
        <div id="dashboard-tasks">
          ${todayTasks.length ? todayTasks.map(t => taskItemHtml(t)).join('') : `
            <div class="empty-state">
              <div class="empty-state-icon">☑</div>
              <div class="empty-state-title">${Languages.t('dashboard.noTasks')}</div>
              <p class="text-secondary text-sm">${Languages.t('dashboard.noTasksDesc')}</p>
            </div>
          `}
        </div>
      </div>
    `;

    $('#quick-add-btn').onclick = () => {
      const input = $('#quick-task-input');
      const title = input.value.trim();
      if (!title) return;
      Tasks.add({ title, date: new Date().toISOString().slice(0, 10) });
      input.value = '';
      toast(Languages.t('tasks.added'), 'success');
      renderPage();
    };
    $('#quick-task-input').onkeydown = (e) => {
      if (e.key === 'Enter') $('#quick-add-btn').click();
    };

    bindTaskItemEvents(container);
  }

  // ----- TASKS -----
  function renderTasks(container) {
    const list = Tasks.filter({
      status: taskFilters.status === 'all' ? undefined : taskFilters.status,
      search: taskFilters.search,
      priority: taskFilters.priority || undefined,
      category: taskFilters.category || undefined
    });

    container.innerHTML = `
      <div class="toolbar">
        <div class="search-box">
          <span class="search-icon">⌕</span>
          <input type="text" class="form-input" id="task-search" placeholder="${Languages.t('tasks.search')}" value="${escapeHtml(taskFilters.search)}">
        </div>
        <select class="form-select filter-select" id="filter-status">
          <option value="all" ${taskFilters.status === 'all' ? 'selected' : ''}>${Languages.t('tasks.filterAll')}</option>
          <option value="active" ${taskFilters.status === 'active' ? 'selected' : ''}>${Languages.t('tasks.filterActive')}</option>
          <option value="completed" ${taskFilters.status === 'completed' ? 'selected' : ''}>${Languages.t('tasks.filterCompleted')}</option>
        </select>
        <select class="form-select filter-select" id="filter-priority">
          <option value="">${Languages.t('tasks.priority')}</option>
          <option value="high" ${taskFilters.priority === 'high' ? 'selected' : ''}>${Languages.t('tasks.high')}</option>
          <option value="medium" ${taskFilters.priority === 'medium' ? 'selected' : ''}>${Languages.t('tasks.medium')}</option>
          <option value="low" ${taskFilters.priority === 'low' ? 'selected' : ''}>${Languages.t('tasks.low')}</option>
        </select>
        <select class="form-select filter-select" id="filter-category">
          <option value="">${Languages.t('tasks.category')}</option>
          <option value="study">${Languages.t('tasks.study')}</option>
          <option value="work">${Languages.t('tasks.work')}</option>
          <option value="personal">${Languages.t('tasks.personal')}</option>
          <option value="sport">${Languages.t('tasks.sport')}</option>
          <option value="other">${Languages.t('tasks.other')}</option>
        </select>
        <button class="btn btn-primary" id="add-task-btn">+ ${Languages.t('tasks.add')}</button>
      </div>
      <div id="tasks-list">
        ${list.length ? list.map(t => taskItemHtml(t)).join('') : `
          <div class="empty-state">
            <div class="empty-state-icon">☑</div>
            <div class="empty-state-title">${Languages.t('tasks.empty')}</div>
            <p class="text-secondary text-sm">${Languages.t('tasks.emptyDesc')}</p>
          </div>
        `}
      </div>
    `;

    $('#add-task-btn').onclick = () => showTaskModal();
    $('#task-search').oninput = (e) => {
      taskFilters.search = e.target.value;
      renderTasks(container);
    };
    $('#filter-status').onchange = (e) => {
      taskFilters.status = e.target.value;
      renderTasks(container);
    };
    $('#filter-priority').onchange = (e) => {
      taskFilters.priority = e.target.value;
      renderTasks(container);
    };
    $('#filter-category').onchange = (e) => {
      taskFilters.category = e.target.value;
      renderTasks(container);
    };
    bindTaskItemEvents(container);
  }

  function taskItemHtml(task) {
    const pri = Languages.t(`tasks.${task.priority}`);
    const cat = Languages.t(`tasks.${task.category}`);
    return `
      <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
        <div class="task-checkbox ${task.completed ? 'checked' : ''}" data-action="toggle">
          ${task.completed ? '✓' : ''}
        </div>
        <div class="task-content">
          <div class="task-title">${escapeHtml(task.title)}</div>
          <div class="task-meta">
            <span class="badge badge-${task.priority}">${pri}</span>
            <span class="badge badge-${task.category}">${cat}</span>
            ${task.date ? `<span>${task.date}</span>` : ''}
            ${task.startTime ? `<span>${task.startTime}${task.endTime ? '–' + task.endTime : ''}</span>` : ''}
          </div>
        </div>
        <div class="task-actions">
          <button class="btn btn-ghost btn-icon" data-action="edit" title="${Languages.t('tasks.edit')}">✎</button>
          <button class="btn btn-ghost btn-icon" data-action="delete" title="${Languages.t('tasks.delete')}">✕</button>
        </div>
      </div>
    `;
  }

  function bindTaskItemEvents(container) {
    container.querySelectorAll('.task-item').forEach(item => {
      const id = item.dataset.id;
      item.querySelector('[data-action="toggle"]')?.addEventListener('click', () => {
        Tasks.toggleComplete(id);
        renderPage();
      });
      item.querySelector('[data-action="edit"]')?.addEventListener('click', () => {
        const task = Tasks.getAll().find(t => t.id === id);
        if (task) showTaskModal(task);
      });
      item.querySelector('[data-action="delete"]')?.addEventListener('click', () => {
        confirmDialog(Languages.t('tasks.confirmDelete'), () => {
          Tasks.remove(id);
          toast(Languages.t('tasks.deleted'), 'success');
          renderPage();
        });
      });
    });
  }

  function showTaskModal(task = null) {
    const isEdit = !!task;
    const t = task || {
      title: '', description: '', date: new Date().toISOString().slice(0, 10),
      startTime: '', endTime: '', priority: 'medium', category: 'other'
    };
    openModal(
      isEdit ? Languages.t('tasks.edit') : Languages.t('tasks.add'),
      `
        <div class="form-group">
          <label class="form-label">${Languages.t('tasks.titlePlaceholder')}</label>
          <input class="form-input" id="task-title" value="${escapeHtml(t.title)}" required>
        </div>
        <div class="form-group">
          <label class="form-label">${Languages.t('tasks.descPlaceholder')}</label>
          <textarea class="form-textarea" id="task-desc">${escapeHtml(t.description || '')}</textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${Languages.t('tasks.date')}</label>
            <input type="date" class="form-input" id="task-date" value="${t.date}">
          </div>
          <div class="form-group">
            <label class="form-label">${Languages.t('tasks.priority')}</label>
            <select class="form-select" id="task-priority">
              <option value="low" ${t.priority === 'low' ? 'selected' : ''}>${Languages.t('tasks.low')}</option>
              <option value="medium" ${t.priority === 'medium' ? 'selected' : ''}>${Languages.t('tasks.medium')}</option>
              <option value="high" ${t.priority === 'high' ? 'selected' : ''}>${Languages.t('tasks.high')}</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">${Languages.t('tasks.startTime')}</label>
            <input type="time" class="form-input" id="task-start" value="${t.startTime || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">${Languages.t('tasks.endTime')}</label>
            <input type="time" class="form-input" id="task-end" value="${t.endTime || ''}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">${Languages.t('tasks.category')}</label>
          <select class="form-select" id="task-category">
            <option value="study" ${t.category === 'study' ? 'selected' : ''}>${Languages.t('tasks.study')}</option>
            <option value="work" ${t.category === 'work' ? 'selected' : ''}>${Languages.t('tasks.work')}</option>
            <option value="personal" ${t.category === 'personal' ? 'selected' : ''}>${Languages.t('tasks.personal')}</option>
            <option value="sport" ${t.category === 'sport' ? 'selected' : ''}>${Languages.t('tasks.sport')}</option>
            <option value="other" ${t.category === 'other' ? 'selected' : ''}>${Languages.t('tasks.other')}</option>
          </select>
        </div>
      `,
      `<button class="btn btn-secondary" id="modal-cancel">${Languages.t('common.cancel')}</button>
       <button class="btn btn-primary" id="modal-save">${Languages.t('common.save')}</button>`
    );
    $('#modal-cancel').onclick = closeModal;
    $('#modal-save').onclick = () => {
      const title = $('#task-title').value.trim();
      if (!title) {
        toast(Languages.t('common.error'), 'error');
        return;
      }
      const data = {
        title,
        description: $('#task-desc').value,
        date: $('#task-date').value,
        startTime: $('#task-start').value,
        endTime: $('#task-end').value,
        priority: $('#task-priority').value,
        category: $('#task-category').value
      };
      if (isEdit) {
        Tasks.update(task.id, data);
        toast(Languages.t('tasks.updated'), 'success');
      } else {
        Tasks.add(data);
        toast(Languages.t('tasks.added'), 'success');
      }
      closeModal();
      renderPage();
    };
  }

  // ----- CALENDAR -----
  function renderCalendar(container) {
    const view = Calendar.getViewMode();
    const selected = Calendar.getSelectedDate();
    const dayTasks = Tasks.getByDate(selected);

    let gridHtml = '';
    if (view === 'month') {
      const cells = Calendar.getMonthGrid();
      const dayNames = Languages.t('common.days');
      gridHtml = `
        <div class="calendar-grid">
          ${dayNames.map(d => `<div class="cal-day-header">${d}</div>`).join('')}
          ${cells.map(c => {
            const tasks = Tasks.getByDate(c.date);
            const dots = tasks.slice(0, 3).map(() => '<span class="cal-dot"></span>').join('');
            return `
              <div class="cal-day ${c.otherMonth ? 'other-month' : ''} ${c.isToday ? 'today' : ''} ${c.date === selected ? 'selected' : ''}"
                   data-date="${c.date}">
                <span class="cal-day-num">${c.day}</span>
                <div class="cal-dots">${dots}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (view === 'week') {
      const days = Calendar.getWeekDays();
      const dayNames = Languages.t('common.days');
      gridHtml = `
        <div class="calendar-grid" style="grid-template-columns: repeat(7, 1fr);">
          ${days.map((d, i) => `
            <div class="cal-day ${d.isToday ? 'today' : ''} ${d.date === selected ? 'selected' : ''}" data-date="${d.date}" style="aspect-ratio: auto; min-height: 80px;">
              <span class="text-sm text-secondary">${dayNames[d.weekday]}</span>
              <span class="cal-day-num" style="font-size: 1.2rem;">${d.day}</span>
              <div class="cal-dots">${Tasks.getByDate(d.date).slice(0, 3).map(() => '<span class="cal-dot"></span>').join('')}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      // Day view — just list tasks
      gridHtml = `<p class="text-secondary mb-16">${Calendar.getTitle()}</p>`;
    }

    container.innerHTML = `
      <div class="calendar-header">
        <div class="calendar-nav">
          <button class="btn btn-secondary btn-sm" id="cal-prev">‹</button>
          <span class="calendar-title">${Calendar.getTitle()}</span>
          <button class="btn btn-secondary btn-sm" id="cal-next">›</button>
          <button class="btn btn-secondary btn-sm" id="cal-today">${Languages.t('calendar.today')}</button>
        </div>
        <div class="calendar-views">
          <button class="view-btn ${view === 'month' ? 'active' : ''}" data-view="month">${Languages.t('calendar.month')}</button>
          <button class="view-btn ${view === 'week' ? 'active' : ''}" data-view="week">${Languages.t('calendar.week')}</button>
          <button class="view-btn ${view === 'day' ? 'active' : ''}" data-view="day">${Languages.t('calendar.day')}</button>
        </div>
      </div>
      <div class="card mb-16">${gridHtml}</div>
      <div class="card">
        <div class="card-header">
          <span class="card-title">${selected}</span>
          <button class="btn btn-primary btn-sm" id="cal-add-task">+ ${Languages.t('calendar.addTask')}</button>
        </div>
        <div id="cal-day-tasks">
          ${dayTasks.length ? dayTasks.map(t => taskItemHtml(t)).join('') : `
            <div class="empty-state" style="padding: 24px;">
              <p class="text-secondary">${Languages.t('calendar.noTasks')}</p>
            </div>
          `}
        </div>
      </div>
    `;

    $('#cal-prev').onclick = () => { Calendar.prev(); renderPage(); };
    $('#cal-next').onclick = () => { Calendar.next(); renderPage(); };
    $('#cal-today').onclick = () => { Calendar.goToday(); renderPage(); };
    $$('.view-btn').forEach(btn => {
      btn.onclick = () => { Calendar.setViewMode(btn.dataset.view); renderPage(); };
    });
    $$('.cal-day[data-date]').forEach(el => {
      el.onclick = () => {
        Calendar.setSelectedDate(el.dataset.date);
        renderPage();
      };
    });
    $('#cal-add-task').onclick = () => {
      showTaskModal({
        title: '', description: '', date: selected,
        startTime: '', endTime: '', priority: 'medium', category: 'other'
      });
    };
    bindTaskItemEvents(container);
  }

  // ----- STATISTICS -----
  function renderStatistics(container) {
    const stats = Statistics.getSummary();
    container.innerHTML = `
      <div class="grid-4 mb-16">
        <div class="card stat-card">
          <div class="stat-value">${stats.todayCompleted}</div>
          <div class="stat-label">${Languages.t('statistics.todayDone')}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.weekCompleted}</div>
          <div class="stat-label">${Languages.t('statistics.weekDone')}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.monthCompleted}</div>
          <div class="stat-label">${Languages.t('statistics.monthDone')}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.completed}</div>
          <div class="stat-label">${Languages.t('statistics.totalDone')}</div>
        </div>
      </div>
      <div class="card mb-16">
        <div class="card-header">
          <span class="card-title">${Languages.t('statistics.completionRate')}</span>
          <span class="font-semibold" style="color: var(--primary)">${stats.completionRate}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${stats.completionRate}%"></div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="card-title">${Languages.t('statistics.dailyActivity')}</span>
        </div>
        <div class="chart-container">
          <canvas id="stats-chart"></canvas>
        </div>
      </div>
    `;
    setTimeout(() => Statistics.renderDailyChart('stats-chart'), 50);
  }

  // ----- POMODORO -----
  function renderPomodoro(container) {
    const state = Pomodoro.getState();
    container.innerHTML = `
      <div class="pomodoro-container">
        <div class="timer-modes">
          <button class="mode-btn ${state.mode === 'focus' ? 'active' : ''}" data-mode="focus">${Languages.t('pomodoro.focus')}</button>
          <button class="mode-btn ${state.mode === 'shortBreak' ? 'active' : ''}" data-mode="shortBreak">${Languages.t('pomodoro.shortBreak')}</button>
          <button class="mode-btn ${state.mode === 'longBreak' ? 'active' : ''}" data-mode="longBreak">${Languages.t('pomodoro.longBreak')}</button>
        </div>
        <div class="timer-display" id="timer-display">${Pomodoro.formatTime(state.remaining)}</div>
        <div class="timer-controls">
          <button class="timer-btn secondary" id="timer-reset" title="${Languages.t('pomodoro.reset')}">↺</button>
          <button class="timer-btn primary" id="timer-toggle">${state.isRunning ? '❚❚' : '▶'}</button>
        </div>
        <div class="session-info">
          ${Languages.t('pomodoro.sessions')}: <strong>${state.sessionsCompleted}</strong>
        </div>
      </div>
    `;

    $$('.mode-btn').forEach(btn => {
      btn.onclick = () => {
        Pomodoro.setMode(btn.dataset.mode);
        renderPage();
      };
    });

    $('#timer-toggle').onclick = () => {
      const s = Pomodoro.getState();
      if (s.isRunning) Pomodoro.pause();
      else if (s.remaining > 0 && s.remaining < Pomodoro.DURATIONS[s.mode]) Pomodoro.resume();
      else Pomodoro.start();
      updateTimerUI();
    };

    $('#timer-reset').onclick = () => {
      Pomodoro.reset();
      updateTimerUI();
    };

    Pomodoro.setCallbacks(
      (s) => updateTimerUI(s),
      () => {
        toast(Languages.t('pomodoro.sessionComplete'), 'success');
        updateTimerUI();
      }
    );
  }

  function updateTimerUI(state) {
    state = state || Pomodoro.getState();
    const display = $('#timer-display');
    const toggle = $('#timer-toggle');
    if (display) display.textContent = Pomodoro.formatTime(state.remaining);
    if (toggle) toggle.textContent = state.isRunning ? '❚❚' : '▶';
  }

  // ----- HABITS -----
  function renderHabits(container) {
    const habits = Habits.getAll();
    const progress = Habits.getTodayProgress();

    container.innerHTML = `
      <div class="card mb-16">
        <div class="card-header">
          <span class="card-title">${Languages.t('habits.today')}</span>
          <span>${progress.done}/${progress.total}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress.percent}%"></div>
        </div>
      </div>
      <div class="toolbar">
        <button class="btn btn-primary" id="add-habit-btn">+ ${Languages.t('habits.add')}</button>
      </div>
      <div id="habits-list">
        ${habits.length ? habits.map(h => {
          const done = Habits.isDoneToday(h);
          const streak = Habits.getStreak(h);
          return `
            <div class="habit-item" data-id="${h.id}">
              <div class="habit-check ${done ? 'done' : ''}" data-action="toggle">${done ? '✓' : ''}</div>
              <div class="habit-info">
                <div class="habit-name">${escapeHtml(h.name)}</div>
                <div class="habit-streak">${Languages.t('habits.streak')}: <strong>${streak}</strong> ${Languages.t('habits.days')}</div>
              </div>
              <button class="btn btn-ghost btn-icon" data-action="delete">✕</button>
            </div>
          `;
        }).join('') : `
          <div class="empty-state">
            <div class="empty-state-icon">↻</div>
            <div class="empty-state-title">${Languages.t('habits.empty')}</div>
            <p class="text-secondary text-sm">${Languages.t('habits.emptyDesc')}</p>
          </div>
        `}
      </div>
    `;

    $('#add-habit-btn').onclick = () => {
      openModal(
        Languages.t('habits.add'),
        `<div class="form-group">
          <label class="form-label">${Languages.t('habits.name')}</label>
          <input class="form-input" id="habit-name" placeholder="Kitob o'qish...">
        </div>`,
        `<button class="btn btn-secondary" id="modal-cancel">${Languages.t('common.cancel')}</button>
         <button class="btn btn-primary" id="modal-save">${Languages.t('common.save')}</button>`
      );
      $('#modal-cancel').onclick = closeModal;
      $('#modal-save').onclick = () => {
        const name = $('#habit-name').value.trim();
        if (!name) return;
        Habits.add(name);
        toast(Languages.t('habits.added'), 'success');
        closeModal();
        renderPage();
      };
    };

    container.querySelectorAll('.habit-item').forEach(item => {
      const id = item.dataset.id;
      item.querySelector('[data-action="toggle"]').onclick = () => {
        Habits.toggleToday(id);
        renderPage();
      };
      item.querySelector('[data-action="delete"]').onclick = () => {
        confirmDialog(Languages.t('habits.confirmDelete'), () => {
          Habits.remove(id);
          toast(Languages.t('habits.deleted'), 'success');
          renderPage();
        });
      };
    });
  }

  // ----- AI PLANNER -----
  function renderAIPlanner(container) {
    container.innerHTML = `
      <div class="card">
        <div class="form-group">
          <label class="form-label">${Languages.t('aiPlanner.goals')}</label>
          <textarea class="form-textarea" id="ai-goals" placeholder="${Languages.t('aiPlanner.placeholderGoals')}"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">${Languages.t('aiPlanner.freeTime')}</label>
          <input type="number" class="form-input" id="ai-hours" min="1" max="14" value="8">
        </div>
        <div class="form-group">
          <label class="form-label">${Languages.t('aiPlanner.important')}</label>
          <textarea class="form-textarea" id="ai-important" placeholder="${Languages.t('aiPlanner.placeholderImportant')}"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">${Languages.t('aiPlanner.breaks')}</label>
          <input class="form-input" id="ai-breaks" placeholder="${Languages.t('aiPlanner.placeholderBreaks')}">
        </div>
        <button class="btn btn-primary w-full" id="ai-generate">${Languages.t('aiPlanner.generate')}</button>
        <div id="ai-result" class="planner-result hidden"></div>
      </div>
    `;

    let lastSchedule = null;

    $('#ai-generate').onclick = () => {
      const schedule = AIPlanner.generate({
        goals: $('#ai-goals').value,
        freeHours: $('#ai-hours').value,
        important: $('#ai-important').value,
        breaks: $('#ai-breaks').value
      });
      lastSchedule = schedule;
      const resultEl = $('#ai-result');
      resultEl.classList.remove('hidden');
      resultEl.innerHTML = `
        <h3 class="card-title mb-16">${Languages.t('aiPlanner.result')}</h3>
        ${schedule.map(s => `
          <div class="schedule-item">
            <div class="schedule-time">${s.start} – ${s.end}</div>
            <div class="schedule-task">
              <div class="font-medium">${escapeHtml(s.title)}</div>
              <div class="schedule-type">${s.type === 'break' ? Languages.t('aiPlanner.break') : (s.priority || '')}</div>
            </div>
          </div>
        `).join('')}
        <button class="btn btn-primary w-full mt-16" id="ai-apply">${Languages.t('aiPlanner.apply')}</button>
      `;
      $('#ai-apply').onclick = () => {
        AIPlanner.applyToTasks(lastSchedule);
        toast(Languages.t('aiPlanner.applied'), 'success');
        navigate('tasks');
      };
    };
  }

  // ----- PROFILE -----
  function renderProfile(container) {
    const profile = Profile.get();
    const stats = Tasks.getStats();
    const initials = Profile.getInitials(profile.name);

    container.innerHTML = `
      <div class="profile-header">
        <div class="profile-avatar" id="avatar-btn">
          ${profile.avatar ? `<img src="${profile.avatar}" alt="Avatar">` : initials}
          <div class="profile-avatar-overlay">${Languages.t('profile.changeAvatar')}</div>
        </div>
        <div>
          <h2 class="font-semibold" style="font-size: 1.3rem;">${escapeHtml(profile.name)}</h2>
          <p class="text-secondary">${escapeHtml(profile.email || '')}</p>
        </div>
      </div>
      <input type="file" id="avatar-input" accept="image/*" class="hidden">
      <div class="grid-2 mb-16">
        <div class="card stat-card">
          <div class="stat-value">${stats.total}</div>
          <div class="stat-label">${Languages.t('profile.tasksCreated')}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-value">${stats.completed}</div>
          <div class="stat-label">${Languages.t('profile.tasksCompleted')}</div>
        </div>
      </div>
      <div class="card">
        <div class="form-group">
          <label class="form-label">${Languages.t('profile.name')}</label>
          <input class="form-input" id="profile-name" value="${escapeHtml(profile.name)}">
        </div>
        <div class="form-group">
          <label class="form-label">${Languages.t('profile.email')}</label>
          <input type="email" class="form-input" id="profile-email" value="${escapeHtml(profile.email || '')}">
        </div>
        <button class="btn btn-primary" id="profile-save">${Languages.t('profile.save')}</button>
      </div>
    `;

    $('#avatar-btn').onclick = () => $('#avatar-input').click();
    $('#avatar-input').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 500000) {
        toast('Max 500KB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        Profile.setAvatar(ev.target.result);
        renderPage();
      };
      reader.readAsDataURL(file);
    };

    $('#profile-save').onclick = () => {
      Profile.update({
        name: $('#profile-name').value.trim() || 'User',
        email: $('#profile-email').value.trim()
      });
      toast(Languages.t('profile.saved'), 'success');
      updateSidebarUser();
      renderPage();
    };
  }

  // ----- SETTINGS -----
  function renderSettings(container) {
    const theme = Settings.getTheme();
    const lang = Languages.getLanguage();
    const settings = Settings.getSettings();

    container.innerHTML = `
      <div class="settings-section">
        <div class="settings-section-title">${Languages.t('settings.appearance')}</div>
        <div class="card">
          <div class="setting-item">
            <div>
              <div class="setting-label">${Languages.t('settings.theme')}</div>
              <div class="setting-desc">${theme === 'dark' ? Languages.t('settings.dark') : Languages.t('settings.light')}</div>
            </div>
            <div class="toggle ${theme === 'dark' ? 'active' : ''}" id="theme-switch">
              <div class="toggle-knob"></div>
            </div>
          </div>
          <div class="setting-item">
            <div>
              <div class="setting-label">${Languages.t('settings.language')}</div>
            </div>
            <select class="form-select" id="lang-select" style="width: auto;">
              <option value="uz" ${lang === 'uz' ? 'selected' : ''}>O'zbek</option>
              <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
              <option value="ru" ${lang === 'ru' ? 'selected' : ''}>Русский</option>
            </select>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-section-title">${Languages.t('settings.notifications')}</div>
        <div class="card">
          <div class="setting-item">
            <div>
              <div class="setting-label">${Languages.t('settings.enableNotif')}</div>
            </div>
            <div class="toggle ${settings.notifications ? 'active' : ''}" id="notif-switch">
              <div class="toggle-knob"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <div class="settings-section-title">${Languages.t('settings.data')}</div>
        <div class="card">
          <div class="setting-item">
            <div class="setting-label">${Languages.t('settings.export')}</div>
            <button class="btn btn-secondary btn-sm" id="export-btn">JSON</button>
          </div>
          <div class="setting-item">
            <div class="setting-label">${Languages.t('settings.import')}</div>
            <button class="btn btn-secondary btn-sm" id="import-btn">JSON</button>
            <input type="file" id="import-input" accept=".json,application/json" class="hidden">
          </div>
          <div class="setting-item">
            <div class="setting-label" style="color: var(--danger)">${Languages.t('settings.clear')}</div>
            <button class="btn btn-danger btn-sm" id="clear-btn">${Languages.t('common.delete')}</button>
          </div>
        </div>
      </div>
    `;

    $('#theme-switch').onclick = () => {
      Settings.toggleTheme();
      renderPage();
    };
    $('#lang-select').onchange = (e) => {
      Languages.setLanguage(e.target.value);
      $('#lang-toggle').textContent = e.target.value.toUpperCase();
      renderPage();
    };
    $('#notif-switch').onclick = async () => {
      const s = Settings.getSettings();
      if (!s.notifications) {
        const perm = await Settings.requestNotificationPermission();
        if (perm === 'granted' || perm === 'unsupported') {
          Settings.updateSettings({ notifications: true });
        }
      } else {
        Settings.updateSettings({ notifications: false });
      }
      renderPage();
    };

    $('#export-btn').onclick = () => {
      const data = Storage.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mening-kunim-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast(Languages.t('settings.exported'), 'success');
    };

    $('#import-btn').onclick = () => $('#import-input').click();
    $('#import-input').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const result = Storage.importData(ev.target.result);
        if (result.success) {
          toast(Languages.t('settings.imported'), 'success');
          // Re-init theme & lang
          Settings.initTheme();
          Languages.init();
          Languages.setLanguage(Storage.get('language', 'uz'));
          renderPage();
        } else {
          toast(Languages.t('settings.importError'), 'error');
        }
      };
      reader.readAsText(file);
    };

    $('#clear-btn').onclick = () => {
      confirmDialog(Languages.t('settings.clearConfirm'), () => {
        Storage.clearAll();
        toast(Languages.t('settings.cleared'), 'success');
        location.reload();
      });
    };
  }

  // ========== SIDEBAR USER ==========
  function updateSidebarUser() {
    const profile = Profile.get();
    const nameEl = $('#sidebar-name');
    const avatarEl = $('#sidebar-avatar');
    if (nameEl) nameEl.textContent = profile.name;
    if (avatarEl) {
      if (profile.avatar) {
        avatarEl.innerHTML = `<img src="${profile.avatar}" alt="">`;
      } else {
        avatarEl.textContent = Profile.getInitials(profile.name);
      }
    }
  }

  // ========== INIT ==========
  function init() {
    Languages.init();
    Settings.initTheme();
    Languages.applyTranslations();

    const lang = Languages.getLanguage();
    $('#lang-toggle').textContent = lang.toUpperCase();

    // Nav events
    $$('.nav-item, .bottom-nav-item').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.page));
    });

    $('#menu-toggle').onclick = openSidebar;
    $('#sidebar-close').onclick = closeSidebar;
    $('#theme-toggle').onclick = () => {
      Settings.toggleTheme();
    };
    $('#lang-toggle').onclick = () => {
      const order = ['uz', 'en', 'ru'];
      const current = Languages.getLanguage();
      const next = order[(order.indexOf(current) + 1) % order.length];
      Languages.setLanguage(next);
      $('#lang-toggle').textContent = next.toUpperCase();
      renderPage();
    };

    $('#modal-close').onclick = closeModal;
    $('#modal-overlay').addEventListener('click', (e) => {
      if (e.target === $('#modal-overlay')) closeModal();
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    // Start reminder checker
    Reminders.startChecking();
    Settings.requestNotificationPermission();

    updateSidebarUser();
    navigate('dashboard');
  }

  return { init, navigate, toast, openModal, closeModal };
})();

document.addEventListener('DOMContentLoaded', App.init);
