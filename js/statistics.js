/**
 * Statistics Module — Chart.js based
 */
const Statistics = (() => {
  let chartInstance = null;

  function destroyChart() {
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
  }

  function renderDailyChart(canvasId) {
    destroyChart();
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const activity = Tasks.getDailyActivity(14);
    const isDark = Settings.getTheme() === 'dark';
    const textColor = isDark ? '#8B92A5' : '#858B98';
    const gridColor = isDark ? '#2A2F3A' : '#E7EAF0';

    chartInstance = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: activity.map(a => a.label),
        datasets: [
          {
            label: Languages.t('statistics.todayDone'),
            data: activity.map(a => a.completed),
            backgroundColor: '#1677FF',
            borderRadius: 6,
            barThickness: 16
          },
          {
            label: 'Total',
            data: activity.map(a => a.total),
            backgroundColor: isDark ? '#2A2F3A' : '#E7EAF0',
            borderRadius: 6,
            barThickness: 16
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isDark ? '#1A1D24' : '#fff',
            titleColor: isDark ? '#F0F2F5' : '#17191D',
            bodyColor: isDark ? '#8B92A5' : '#858B98',
            borderColor: gridColor,
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { size: 11 } }
          },
          y: {
            beginAtZero: true,
            grid: { color: gridColor },
            ticks: { color: textColor, stepSize: 1, font: { size: 11 } }
          }
        }
      }
    });
  }

  function getSummary() {
    return Tasks.getStats();
  }

  return { renderDailyChart, destroyChart, getSummary };
})();
