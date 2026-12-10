/**
 * Languages Module — i18n support for Uzbek, English, Russian
 */
const Languages = (() => {
  const translations = {
    uz: {
      appName: 'MENING KUNIM',
      online: 'Onlayn',
      nav: {
        dashboard: 'Dashboard',
        tasks: 'Vazifalarim',
        calendar: 'Kalendar',
        statistics: 'Statistika',
        pomodoro: 'Fokus Taymer',
        habits: 'Odatlarim',
        aiPlanner: 'AI Planner',
        profile: 'Profil',
        settings: 'Sozlamalar',
        more: 'Ko\'proq'
      },
      greeting: {
        morning: 'Xayrli tong',
        afternoon: 'Xayrli kun',
        evening: 'Xayrli kech',
        night: 'Xayrli tun'
      },
      motivation: [
        'Bugun yangi imkoniyatlar kuni!',
        'Kichik qadamlar katta natijalarga olib keladi.',
        'Siz qodirsiz — ishoning!',
        'Har bir kun — yangi boshlanish.',
        'Maqsadga erishish uchun harakat qiling.'
      ],
      dashboard: {
        todayTasks: 'Bugungi vazifalar',
        completed: 'Bajarilgan',
        pending: 'Qolgan',
        progress: 'Kunlik progress',
        quickAdd: 'Tezkor vazifa qo\'shish...',
        add: 'Qo\'shish',
        schedule: 'Bugungi jadval',
        noTasks: 'Bugun vazifa yo\'q',
        noTasksDesc: 'Yangi vazifa qo\'shing va kunni boshlang'
      },
      tasks: {
        title: 'Vazifalarim',
        add: 'Yangi vazifa',
        edit: 'Tahrirlash',
        delete: 'O\'chirish',
        search: 'Qidirish...',
        filterAll: 'Barchasi',
        filterActive: 'Faol',
        filterCompleted: 'Bajarilgan',
        priority: 'Muhimlik',
        category: 'Kategoriya',
        date: 'Sana',
        startTime: 'Boshlanish',
        endTime: 'Tugash',
        titlePlaceholder: 'Vazifa nomi',
        descPlaceholder: 'Tavsif (ixtiyoriy)',
        low: 'Past',
        medium: 'O\'rta',
        high: 'Yuqori',
        study: 'O\'qish',
        work: 'Ish',
        personal: 'Shaxsiy',
        sport: 'Sport',
        other: 'Boshqa',
        save: 'Saqlash',
        cancel: 'Bekor qilish',
        empty: 'Vazifa topilmadi',
        emptyDesc: 'Yangi vazifa yaratib boshlang',
        confirmDelete: 'Bu vazifani o\'chirishni xohlaysizmi?',
        added: 'Vazifa qo\'shildi',
        updated: 'Vazifa yangilandi',
        deleted: 'Vazifa o\'chirildi'
      },
      calendar: {
        title: 'Kalendar',
        month: 'Oy',
        week: 'Hafta',
        day: 'Kun',
        today: 'Bugun',
        prev: 'Oldingi',
        next: 'Keyingi',
        noTasks: 'Bu kunda vazifa yo\'q',
        addTask: 'Vazifa qo\'shish'
      },
      statistics: {
        title: 'Statistika',
        todayDone: 'Bugun bajarilgan',
        weekDone: 'Haftalik',
        monthDone: 'Oylik',
        totalDone: 'Jami bajarilgan',
        completionRate: 'Bajarish foizi',
        dailyActivity: 'Kunlik faoliyat',
        noData: 'Ma\'lumot yetarli emas'
      },
      pomodoro: {
        title: 'Fokus Taymer',
        focus: 'Fokus',
        shortBreak: 'Qisqa tanaffus',
        longBreak: 'Uzoq tanaffus',
        start: 'Boshlash',
        pause: 'Pauza',
        resume: 'Davom etish',
        reset: 'Qayta',
        sessions: 'Sessiyalar',
        focusTime: 'Fokus vaqti',
        minutes: 'daq',
        sessionComplete: 'Sessiya tugadi!',
        takeBreak: 'Tanaffus qiling'
      },
      habits: {
        title: 'Odatlarim',
        add: 'Yangi odat',
        name: 'Odat nomi',
        streak: 'Ketma-ket',
        days: 'kun',
        today: 'Bugun',
        history: 'Tarix',
        empty: 'Hali odat yo\'q',
        emptyDesc: 'Yaxshi odat yaratib boshlang',
        added: 'Odat qo\'shildi',
        deleted: 'Odat o\'chirildi',
        alreadyDone: 'Bugun allaqachon bajarilgan',
        confirmDelete: 'Bu odatni o\'chirishni xohlaysizmi?'
      },
      aiPlanner: {
        title: 'Smart Planner',
        goals: 'Bugungi maqsadlaringiz',
        freeTime: 'Bo\'sh vaqt (soat)',
        important: 'Muhim vazifalar',
        breaks: 'Tanaffus istaklari',
        generate: 'Jadval yaratish',
        apply: 'Vazifalarga qo\'shish',
        result: 'Tayyor jadval',
        break: 'Tanaffus',
        applied: 'Jadval vazifalarga qo\'shildi',
        placeholderGoals: 'Masalan: Loyihani yakunlash, Kitob o\'qish...',
        placeholderImportant: 'Eng muhim ishlar...',
        placeholderBreaks: 'Masalan: 10 daqiqa dam olish...'
      },
      profile: {
        title: 'Profil',
        name: 'Ism',
        email: 'Email',
        changeAvatar: 'Rasm',
        tasksCreated: 'Yaratilgan vazifalar',
        tasksCompleted: 'Bajarilgan vazifalar',
        save: 'Saqlash',
        saved: 'Profil saqlandi'
      },
      settings: {
        title: 'Sozlamalar',
        appearance: 'Ko\'rinish',
        theme: 'Mavzu',
        light: 'Yorug\'',
        dark: 'Qorong\'u',
        language: 'Til',
        notifications: 'Bildirishnomalar',
        enableNotif: 'Bildirishnomalarni yoqish',
        data: 'Ma\'lumotlar',
        export: 'Eksport (JSON)',
        import: 'Import (JSON)',
        clear: 'Barcha ma\'lumotlarni tozalash',
        clearConfirm: 'Barcha ma\'lumotlar o\'chiriladi. Davom etasizmi?',
        exported: 'Ma\'lumotlar eksport qilindi',
        imported: 'Ma\'lumotlar import qilindi',
        cleared: 'Ma\'lumotlar tozalandi',
        importError: 'Noto\'g\'ri JSON fayl'
      },
      reminders: {
        title: 'Eslatmalar',
        add: 'Eslatma qo\'shish',
        time: 'Vaqt',
        empty: 'Eslatma yo\'q',
        deleted: 'Eslatma o\'chirildi',
        permission: 'Bildirishnoma ruxsati so\'ralmoqda...'
      },
      common: {
        save: 'Saqlash',
        cancel: 'Bekor qilish',
        delete: 'O\'chirish',
        edit: 'Tahrirlash',
        close: 'Yopish',
        confirm: 'Tasdiqlash',
        yes: 'Ha',
        no: 'Yo\'q',
        loading: 'Yuklanmoqda...',
        error: 'Xatolik yuz berdi',
        success: 'Muvaffaqiyatli',
        days: ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'],
        months: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr']
      }
    },
    en: {
      appName: 'MENING KUNIM',
      online: 'Online',
      nav: {
        dashboard: 'Dashboard',
        tasks: 'My Tasks',
        calendar: 'Calendar',
        statistics: 'Statistics',
        pomodoro: 'Focus Timer',
        habits: 'My Habits',
        aiPlanner: 'AI Planner',
        profile: 'Profile',
        settings: 'Settings',
        more: 'More'
      },
      greeting: {
        morning: 'Good morning',
        afternoon: 'Good afternoon',
        evening: 'Good evening',
        night: 'Good night'
      },
      motivation: [
        'Today is full of new opportunities!',
        'Small steps lead to big results.',
        'You are capable — believe!',
        'Every day is a new beginning.',
        'Take action to reach your goals.'
      ],
      dashboard: {
        todayTasks: 'Today\'s tasks',
        completed: 'Completed',
        pending: 'Pending',
        progress: 'Daily progress',
        quickAdd: 'Quick add task...',
        add: 'Add',
        schedule: 'Today\'s schedule',
        noTasks: 'No tasks for today',
        noTasksDesc: 'Add a new task and start your day'
      },
      tasks: {
        title: 'My Tasks',
        add: 'New Task',
        edit: 'Edit',
        delete: 'Delete',
        search: 'Search...',
        filterAll: 'All',
        filterActive: 'Active',
        filterCompleted: 'Completed',
        priority: 'Priority',
        category: 'Category',
        date: 'Date',
        startTime: 'Start',
        endTime: 'End',
        titlePlaceholder: 'Task title',
        descPlaceholder: 'Description (optional)',
        low: 'Low',
        medium: 'Medium',
        high: 'High',
        study: 'Study',
        work: 'Work',
        personal: 'Personal',
        sport: 'Sport',
        other: 'Other',
        save: 'Save',
        cancel: 'Cancel',
        empty: 'No tasks found',
        emptyDesc: 'Create a new task to get started',
        confirmDelete: 'Do you want to delete this task?',
        added: 'Task added',
        updated: 'Task updated',
        deleted: 'Task deleted'
      },
      calendar: {
        title: 'Calendar',
        month: 'Month',
        week: 'Week',
        day: 'Day',
        today: 'Today',
        prev: 'Prev',
        next: 'Next',
        noTasks: 'No tasks on this day',
        addTask: 'Add task'
      },
      statistics: {
        title: 'Statistics',
        todayDone: 'Completed today',
        weekDone: 'This week',
        monthDone: 'This month',
        totalDone: 'Total completed',
        completionRate: 'Completion rate',
        dailyActivity: 'Daily activity',
        noData: 'Not enough data'
      },
      pomodoro: {
        title: 'Focus Timer',
        focus: 'Focus',
        shortBreak: 'Short Break',
        longBreak: 'Long Break',
        start: 'Start',
        pause: 'Pause',
        resume: 'Resume',
        reset: 'Reset',
        sessions: 'Sessions',
        focusTime: 'Focus time',
        minutes: 'min',
        sessionComplete: 'Session complete!',
        takeBreak: 'Take a break'
      },
      habits: {
        title: 'My Habits',
        add: 'New Habit',
        name: 'Habit name',
        streak: 'Streak',
        days: 'days',
        today: 'Today',
        history: 'History',
        empty: 'No habits yet',
        emptyDesc: 'Create a good habit to start',
        added: 'Habit added',
        deleted: 'Habit deleted',
        alreadyDone: 'Already done today',
        confirmDelete: 'Do you want to delete this habit?'
      },
      aiPlanner: {
        title: 'Smart Planner',
        goals: 'Today\'s goals',
        freeTime: 'Free time (hours)',
        important: 'Important tasks',
        breaks: 'Break preferences',
        generate: 'Generate schedule',
        apply: 'Add to tasks',
        result: 'Ready schedule',
        break: 'Break',
        applied: 'Schedule added to tasks',
        placeholderGoals: 'E.g.: Finish project, Read a book...',
        placeholderImportant: 'Most important work...',
        placeholderBreaks: 'E.g.: 10 min rest...'
      },
      profile: {
        title: 'Profile',
        name: 'Name',
        email: 'Email',
        changeAvatar: 'Photo',
        tasksCreated: 'Tasks created',
        tasksCompleted: 'Tasks completed',
        save: 'Save',
        saved: 'Profile saved'
      },
      settings: {
        title: 'Settings',
        appearance: 'Appearance',
        theme: 'Theme',
        light: 'Light',
        dark: 'Dark',
        language: 'Language',
        notifications: 'Notifications',
        enableNotif: 'Enable notifications',
        data: 'Data',
        export: 'Export (JSON)',
        import: 'Import (JSON)',
        clear: 'Clear all data',
        clearConfirm: 'All data will be deleted. Continue?',
        exported: 'Data exported',
        imported: 'Data imported',
        cleared: 'Data cleared',
        importError: 'Invalid JSON file'
      },
      reminders: {
        title: 'Reminders',
        add: 'Add reminder',
        time: 'Time',
        empty: 'No reminders',
        deleted: 'Reminder deleted',
        permission: 'Requesting notification permission...'
      },
      common: {
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        close: 'Close',
        confirm: 'Confirm',
        yes: 'Yes',
        no: 'No',
        loading: 'Loading...',
        error: 'An error occurred',
        success: 'Success',
        days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
      }
    },
    ru: {
      appName: 'MENING KUNIM',
      online: 'Онлайн',
      nav: {
        dashboard: 'Дашборд',
        tasks: 'Мои задачи',
        calendar: 'Календарь',
        statistics: 'Статистика',
        pomodoro: 'Фокус Таймер',
        habits: 'Мои привычки',
        aiPlanner: 'AI Планировщик',
        profile: 'Профиль',
        settings: 'Настройки',
        more: 'Ещё'
      },
      greeting: {
        morning: 'Доброе утро',
        afternoon: 'Добрый день',
        evening: 'Добрый вечер',
        night: 'Доброй ночи'
      },
      motivation: [
        'Сегодня день новых возможностей!',
        'Маленькие шаги ведут к большим результатам.',
        'Вы способны — верьте!',
        'Каждый день — новое начало.',
        'Действуйте, чтобы достичь целей.'
      ],
      dashboard: {
        todayTasks: 'Задачи на сегодня',
        completed: 'Выполнено',
        pending: 'Осталось',
        progress: 'Дневной прогресс',
        quickAdd: 'Быстро добавить задачу...',
        add: 'Добавить',
        schedule: 'Расписание на сегодня',
        noTasks: 'Нет задач на сегодня',
        noTasksDesc: 'Добавьте задачу и начните день'
      },
      tasks: {
        title: 'Мои задачи',
        add: 'Новая задача',
        edit: 'Редактировать',
        delete: 'Удалить',
        search: 'Поиск...',
        filterAll: 'Все',
        filterActive: 'Активные',
        filterCompleted: 'Выполненные',
        priority: 'Приоритет',
        category: 'Категория',
        date: 'Дата',
        startTime: 'Начало',
        endTime: 'Конец',
        titlePlaceholder: 'Название задачи',
        descPlaceholder: 'Описание (необязательно)',
        low: 'Низкий',
        medium: 'Средний',
        high: 'Высокий',
        study: 'Учёба',
        work: 'Работа',
        personal: 'Личное',
        sport: 'Спорт',
        other: 'Другое',
        save: 'Сохранить',
        cancel: 'Отмена',
        empty: 'Задачи не найдены',
        emptyDesc: 'Создайте новую задачу',
        confirmDelete: 'Удалить эту задачу?',
        added: 'Задача добавлена',
        updated: 'Задача обновлена',
        deleted: 'Задача удалена'
      },
      calendar: {
        title: 'Календарь',
        month: 'Месяц',
        week: 'Неделя',
        day: 'День',
        today: 'Сегодня',
        prev: 'Назад',
        next: 'Вперёд',
        noTasks: 'Нет задач в этот день',
        addTask: 'Добавить задачу'
      },
      statistics: {
        title: 'Статистика',
        todayDone: 'Выполнено сегодня',
        weekDone: 'За неделю',
        monthDone: 'За месяц',
        totalDone: 'Всего выполнено',
        completionRate: 'Процент выполнения',
        dailyActivity: 'Ежедневная активность',
        noData: 'Недостаточно данных'
      },
      pomodoro: {
        title: 'Фокус Таймер',
        focus: 'Фокус',
        shortBreak: 'Короткий перерыв',
        longBreak: 'Длинный перерыв',
        start: 'Старт',
        pause: 'Пауза',
        resume: 'Продолжить',
        reset: 'Сброс',
        sessions: 'Сессии',
        focusTime: 'Время фокуса',
        minutes: 'мин',
        sessionComplete: 'Сессия завершена!',
        takeBreak: 'Сделайте перерыв'
      },
      habits: {
        title: 'Мои привычки',
        add: 'Новая привычка',
        name: 'Название привычки',
        streak: 'Серия',
        days: 'дней',
        today: 'Сегодня',
        history: 'История',
        empty: 'Пока нет привычек',
        emptyDesc: 'Создайте хорошую привычку',
        added: 'Привычка добавлена',
        deleted: 'Привычка удалена',
        alreadyDone: 'Уже выполнено сегодня',
        confirmDelete: 'Удалить эту привычку?'
      },
      aiPlanner: {
        title: 'Умный Планировщик',
        goals: 'Цели на сегодня',
        freeTime: 'Свободное время (часы)',
        important: 'Важные задачи',
        breaks: 'Предпочтения перерывов',
        generate: 'Создать расписание',
        apply: 'Добавить в задачи',
        result: 'Готовое расписание',
        break: 'Перерыв',
        applied: 'Расписание добавлено в задачи',
        placeholderGoals: 'Напр.: Закончить проект, Читать книгу...',
        placeholderImportant: 'Самая важная работа...',
        placeholderBreaks: 'Напр.: 10 мин отдыха...'
      },
      profile: {
        title: 'Профиль',
        name: 'Имя',
        email: 'Email',
        changeAvatar: 'Фото',
        tasksCreated: 'Создано задач',
        tasksCompleted: 'Выполнено задач',
        save: 'Сохранить',
        saved: 'Профиль сохранён'
      },
      settings: {
        title: 'Настройки',
        appearance: 'Внешний вид',
        theme: 'Тема',
        light: 'Светлая',
        dark: 'Тёмная',
        language: 'Язык',
        notifications: 'Уведомления',
        enableNotif: 'Включить уведомления',
        data: 'Данные',
        export: 'Экспорт (JSON)',
        import: 'Импорт (JSON)',
        clear: 'Очистить все данные',
        clearConfirm: 'Все данные будут удалены. Продолжить?',
        exported: 'Данные экспортированы',
        imported: 'Данные импортированы',
        cleared: 'Данные очищены',
        importError: 'Неверный JSON файл'
      },
      reminders: {
        title: 'Напоминания',
        add: 'Добавить напоминание',
        time: 'Время',
        empty: 'Нет напоминаний',
        deleted: 'Напоминание удалено',
        permission: 'Запрос разрешения на уведомления...'
      },
      common: {
        save: 'Сохранить',
        cancel: 'Отмена',
        delete: 'Удалить',
        edit: 'Редактировать',
        close: 'Закрыть',
        confirm: 'Подтвердить',
        yes: 'Да',
        no: 'Нет',
        loading: 'Загрузка...',
        error: 'Произошла ошибка',
        success: 'Успешно',
        days: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
        months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']
      }
    }
  };

  let currentLang = 'uz';

  function t(key) {
    const keys = key.split('.');
    let val = translations[currentLang];
    for (const k of keys) {
      if (val && typeof val === 'object') val = val[k];
      else return key;
    }
    return val !== undefined ? val : key;
  }

  function setLanguage(lang) {
    if (translations[lang]) {
      currentLang = lang;
      Storage.set('language', lang);
      applyTranslations();
      return true;
    }
    return false;
  }

  function getLanguage() {
    return currentLang;
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = t(key);
    });
  }

  function init() {
    const saved = Storage.get('language', 'uz');
    currentLang = translations[saved] ? saved : 'uz';
  }

  function getMotivation() {
    const list = t('motivation');
    if (Array.isArray(list)) {
      return list[Math.floor(Math.random() * list.length)];
    }
    return '';
  }

  return { t, setLanguage, getLanguage, applyTranslations, init, getMotivation, translations };
})();
