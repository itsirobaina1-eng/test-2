// ===== CHART MANAGER =====
const Charts = {
  instances: {},

  destroy(id) {
    if (this.instances[id]) {
      this.instances[id].destroy();
      delete this.instances[id];
    }
  },

  // Trend line chart for product
  productTrend(canvasId, data, label = 'Trend Score') {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['8w', '7w', '6w', '5w', '4w', '3w', '2w', '1w'],
        datasets: [{
          label,
          data,
          borderColor: '#00C48C',
          backgroundColor: 'rgba(0,196,140,0.08)',
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointRadius: 3,
          pointBackgroundColor: '#00C48C'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { mode: 'index' } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: '#F0F4F8' }, ticks: { font: { size: 10 } }, min: 0, max: 100 }
        }
      }
    });
  },

  // Overview multi-line chart
  overviewChart(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Winning Products Found',
            data: [28, 35, 42, 38, 51, 47, 55],
            borderColor: '#00C48C',
            backgroundColor: 'rgba(0,196,140,0.1)',
            borderWidth: 2.5,
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: '#00C48C'
          },
          {
            label: 'Avg Score',
            data: [78, 81, 79, 82, 85, 83, 87],
            borderColor: '#3B82F6',
            backgroundColor: 'transparent',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: '#3B82F6',
            borderDash: [5, 5]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 12 } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: '#F0F4F8' }, beginAtZero: false }
        }
      }
    });
  },

  // Category donut
  categoryDonut(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Health & Beauty', 'Home & Decor', 'Electronics', 'Sports', 'Fashion', 'Kids'],
        datasets: [{
          data: [28, 22, 20, 15, 10, 5],
          backgroundColor: ['#00C48C', '#3B82F6', '#8B5CF6', '#FFD166', '#F4845F', '#6EE7B7'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: {
            position: 'right',
            labels: { font: { size: 11 }, boxWidth: 10, padding: 8 }
          }
        }
      }
    });
  },

  // ATX market chart
  marketChart(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const labels = Array.from({length: 30}, (_, i) => `${i+1}`);
    const base = 3700;
    const data = labels.map((_, i) => base + Math.sin(i*0.5)*40 + i*5 + (Math.random()-0.4)*25);
    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'ATX Index',
          data,
          borderColor: '#00C48C',
          backgroundColor: 'rgba(0,196,140,0.08)',
          borderWidth: 2,
          tension: 0.3,
          fill: true,
          pointRadius: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { maxTicksLimit: 6, font: { size: 10 } } },
          y: { grid: { color: '#F0F4F8' }, ticks: { font: { size: 10 } } }
        }
      }
    });
  },

  // Category bar chart
  categoryBar(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Health', 'Home Decor', 'Electronics', 'Sports', 'Fashion'],
        datasets: [{
          label: 'Avg Win Score',
          data: [87, 84, 80, 82, 76],
          backgroundColor: ['#00C48C', '#3B82F6', '#8B5CF6', '#FFD166', '#F4845F'],
          borderRadius: 6,
          barThickness: 28
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: '#F0F4F8' }, min: 60, max: 100 }
        }
      }
    });
  },

  // Platform source pie
  platformPie(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['TikTok', 'Instagram', 'Amazon', 'Google Trends', 'Shopify'],
        datasets: [{
          data: [38, 24, 18, 12, 8],
          backgroundColor: ['#5B5BD6', '#E1306C', '#FF9900', '#4285F4', '#95BF47'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { position: 'bottom', labels: { font: { size: 10 }, boxWidth: 10, padding: 6 } }
        }
      }
    });
  },

  // Austria real estate bar
  realEstateChart(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Wien', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Bregenz'],
        datasets: [
          {
            label: 'Avg €/m²',
            data: [5800, 3200, 3100, 4800, 4500, 3900],
            backgroundColor: 'rgba(0,196,140,0.7)',
            borderRadius: 5,
            barThickness: 22
          },
          {
            label: 'Rental Yield %',
            data: [3.2, 4.8, 4.6, 3.8, 3.5, 4.1],
            backgroundColor: 'rgba(59,130,246,0.7)',
            borderRadius: 5,
            barThickness: 22,
            yAxisID: 'y2'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 12 } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: '#F0F4F8' }, title: { display: true, text: '€/m²', font: { size: 10 } } },
          y2: { position: 'right', grid: { display: false }, title: { display: true, text: 'Yield %', font: { size: 10 } }, max: 8 }
        }
      }
    });
  }
};
