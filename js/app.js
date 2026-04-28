// ===== APP STATE =====
let state = {
  currentView: 'dashboard',
  productFilter: 'all',
  newsTab: 'all',
  productSort: 'score',
  searchQuery: ''
};

// ===== NAVIGATION =====
function navigate(view) {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));

  const navEl = document.querySelector(`[data-view="${view}"]`);
  if (navEl) navEl.classList.add('active');

  const viewEl = document.getElementById(`view-${view}`);
  if (viewEl) viewEl.classList.add('active');

  state.currentView = view;
  updateBreadcrumb(view);
  initView(view);
}

function updateBreadcrumb(view) {
  const labels = {
    dashboard: 'Dashboard',
    products: 'Winning Products',
    news: 'News & Events',
    investments: 'Investment Opportunities',
    calendar: 'Economic Calendar',
    market: 'Market Overview'
  };
  const crumb = document.getElementById('breadcrumb-current');
  if (crumb) crumb.textContent = labels[view] || view;
}

function initView(view) {
  setTimeout(() => {
    switch(view) {
      case 'dashboard': initDashboard(); break;
      case 'products': renderProducts(); break;
      case 'news': renderNews(); break;
      case 'investments': renderInvestments(); break;
      case 'market': initMarket(); break;
      case 'calendar': renderCalendar(); break;
    }
  }, 50);
}

// ===== DASHBOARD =====
function initDashboard() {
  Charts.overviewChart('chart-overview');
  Charts.categoryDonut('chart-category-donut');
  Charts.categoryBar('chart-category-bar');
  renderDashboardProducts();
  renderDashboardSignals();
  renderDashboardNews();
  animateCounters();
}

function renderDashboardProducts() {
  const top3 = [...PRODUCTS].sort((a,b) => b.total - a.total).slice(0, 3);
  const el = document.getElementById('dashboard-top-products');
  if (!el) return;
  el.innerHTML = top3.map(p => `
    <tr class="fade-in" style="cursor:pointer" onclick="navigate('products')">
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:22px">${p.emoji}</span>
          <div>
            <div style="font-weight:600;font-size:12px">${p.name}</div>
            <div style="font-size:11px;color:var(--text-light)">${p.category}</div>
          </div>
        </div>
      </td>
      <td><span class="pill pill-${p.badge === 'hot' ? 'red' : p.badge === 'viral' ? 'purple' : 'green'}">${p.badgeText}</span></td>
      <td><strong>${p.total}</strong>/100</td>
      <td style="color:var(--primary);font-weight:600">${p.profit}</td>
      <td><div class="trend-bar" style="width:80px;height:6px;background:var(--bg);border-radius:10px;overflow:hidden"><div class="trend-fill" style="width:${p.total}%;background:var(--primary);height:100%;border-radius:10px"></div></div></td>
    </tr>
  `).join('');
}

function renderDashboardSignals() {
  const el = document.getElementById('dashboard-signals');
  if (!el) return;
  el.innerHTML = MARKET_DATA.signals.map(s => `
    <div class="signal-item fade-in">
      <div class="signal-dot ${s.type}"></div>
      <div class="signal-body">
        <div class="signal-text">${s.text}</div>
        <div class="signal-time">${s.time}</div>
      </div>
    </div>
  `).join('');
}

function renderDashboardNews() {
  const el = document.getElementById('dashboard-news');
  if (!el) return;
  const items = [...NEWS.austria, ...NEWS.global].slice(0, 4);
  el.innerHTML = items.map(n => `
    <div class="news-item fade-in">
      <span class="news-emoji">${n.emoji}</span>
      <div class="news-body">
        <div class="news-source"><span class="tag">${n.tag}</span></div>
        <div class="news-title">${n.titleEN || n.title}</div>
        <div class="news-meta">
          <span>${n.source}</span>
          <span>${n.time}</span>
          <span class="news-impact impact-${n.impact}">${n.impact.toUpperCase()} IMPACT</span>
        </div>
      </div>
    </div>
  `).join('');
}

function animateCounters() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseFloat(el.dataset.counter);
    const isFloat = el.dataset.counter.includes('.');
    const duration = 1200;
    const start = performance.now();
    function update(now) {
      const pct = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      el.textContent = isFloat ? (target * ease).toFixed(1) : Math.round(target * ease).toLocaleString();
      if (pct < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ===== PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  let filtered = [...PRODUCTS];

  if (state.productFilter !== 'all') {
    filtered = filtered.filter(p => {
      if (state.productFilter === 'hot') return p.badge === 'hot' || p.badge === 'viral';
      if (state.productFilter === 'trending') return p.badge === 'trending';
      if (state.productFilter === 'rising') return p.badge === 'rising' || p.badge === 'new';
      if (state.productFilter === 'low-comp') return p.scores.competition >= 75;
      if (state.productFilter === 'high-margin') return p.scores.margin >= 85;
      return true;
    });
  }

  if (state.productSort === 'score') filtered.sort((a, b) => b.total - a.total);
  else if (state.productSort === 'trend') filtered.sort((a, b) => b.scores.trend - a.scores.trend);
  else if (state.productSort === 'margin') filtered.sort((a, b) => b.scores.margin - a.scores.margin);
  else if (state.productSort === 'competition') filtered.sort((a, b) => b.scores.competition - a.scores.competition);

  if (state.searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  }

  grid.innerHTML = filtered.map((p, idx) => `
    <div class="product-card fade-in" style="animation-delay:${idx*0.06}s">
      <div class="product-img">
        <span>${p.emoji}</span>
        <span class="product-badge badge-${p.badge}">${p.badgeText}</span>
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-category">${p.category}</div>
        <div style="font-size:11px;color:var(--text-mid);margin-bottom:10px;line-height:1.5">${p.description}</div>
        <div class="product-scores">
          ${renderScoreBar('Trend Score', p.scores.trend, '')}
          ${renderScoreBar('Profit Margin', p.scores.margin, 'blue')}
          ${renderScoreBar('Competition Gap', p.scores.competition, 'purple')}
          ${renderScoreBar('Wow Factor', p.scores.wowFactor, 'orange')}
        </div>
        <div class="platforms">
          ${p.platforms.map(pl => `<span class="platform-badge pb-${pl}">${getPlatformIcon(pl)} ${pl.charAt(0).toUpperCase()+pl.slice(1)}</span>`).join('')}
        </div>
        <div class="product-meta" style="margin-top:8px">
          ${p.tags.map(t => `<span class="meta-tag green">${t}</span>`).join('')}
        </div>
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <div><div style="font-size:10px;color:var(--text-light)">Cost Price</div><div style="font-size:13px;font-weight:700">${p.cost}</div></div>
          <div><div style="font-size:10px;color:var(--text-light)">Est. Profit</div><div style="font-size:13px;font-weight:700;color:var(--primary)">${p.profit}</div></div>
          <div><div style="font-size:10px;color:var(--text-light)">Saturation</div><div style="font-size:12px;font-weight:600">${p.saturation}</div></div>
          <div><div style="font-size:10px;color:var(--text-light)">Updated</div><div style="font-size:12px;font-weight:600">${p.lastUpdated}</div></div>
        </div>
      </div>
      <div class="product-footer">
        <div class="product-score-total">
          <div style="position:relative;width:40px;height:40px">
            <svg width="40" height="40" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="16" fill="none" stroke="var(--bg)" stroke-width="5"/>
              <circle cx="20" cy="20" r="16" fill="none" stroke="#00C48C" stroke-width="5"
                stroke-dasharray="${p.total * 1.005} 100.5"
                stroke-dashoffset="25.125"
                stroke-linecap="round"
                style="transition:stroke-dasharray 1s ease"/>
            </svg>
            <span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:11px;font-weight:800">${p.total}</span>
          </div>
          <div>
            <div style="font-size:10px;color:var(--text-light)">Win Score</div>
            <div style="font-size:11px;font-weight:700;color:${p.total>=90?'#DC2626':p.total>=80?'var(--primary)':'var(--text-mid)'}">${p.total>=90?'Excellent':p.total>=80?'Very Good':'Good'}</div>
          </div>
        </div>
        <button class="view-btn" onclick="event.stopPropagation();showProductDetail(${p.id})">View Details →</button>
      </div>
    </div>
  `).join('');

  document.getElementById('products-count').textContent = `${filtered.length} products found`;
}

function renderScoreBar(label, value, color) {
  return `
    <div class="score-item">
      <div class="score-label">${label} <span class="score-num">${value}</span></div>
      <div class="score-bar"><div class="score-fill ${color}" style="width:${value}%"></div></div>
    </div>
  `;
}

function getPlatformIcon(platform) {
  const icons = { tiktok: '♪', instagram: '◈', amazon: '⬡', shopify: '◈', google: '⊕' };
  return icons[platform] || '•';
}

function setProductFilter(filter) {
  state.productFilter = filter;
  document.querySelectorAll('.prod-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderProducts();
}

function setProductSort(sort) {
  state.productSort = sort;
  renderProducts();
}

function showProductDetail(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const modal = document.getElementById('product-modal');
  const content = document.getElementById('modal-content');
  content.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
      <div style="display:flex;align-items:center;gap:12px">
        <span style="font-size:40px">${p.emoji}</span>
        <div>
          <div style="font-size:18px;font-weight:800">${p.name}</div>
          <div style="color:var(--text-light);font-size:13px">${p.category}</div>
        </div>
      </div>
      <button onclick="closeModal()" style="font-size:20px;color:var(--text-light);padding:8px;border-radius:8px;background:var(--bg)">✕</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
      <div style="background:var(--bg);border-radius:10px;padding:14px">
        <div style="font-size:11px;color:var(--text-light);margin-bottom:8px;font-weight:600;text-transform:uppercase">Score Breakdown</div>
        ${Object.entries({
          'Trend Velocity': [p.scores.trend, '#00C48C'],
          'Profit Margin': [p.scores.margin, '#3B82F6'],
          'Competition Gap': [p.scores.competition, '#8B5CF6'],
          'Wow Factor': [p.scores.wowFactor, '#FFD166'],
          'Ad Efficiency': [p.scores.adEfficiency, '#F4845F'],
          'Supplier Score': [p.scores.supplier, '#6EE7B7']
        }).map(([k, [v, c]]) => `
          <div class="gauge-row">
            <div class="gauge-label">${k}</div>
            <div class="gauge-track"><div class="gauge-fill" style="width:${v}%;background:${c}"></div></div>
            <div class="gauge-score">${v}</div>
          </div>
        `).join('')}
      </div>
      <div style="background:var(--bg);border-radius:10px;padding:14px">
        <div style="font-size:11px;color:var(--text-light);margin-bottom:8px;font-weight:600;text-transform:uppercase">Key Metrics</div>
        ${[
          ['Price Range', p.price_range],
          ['Cost Price', p.cost],
          ['Est. Profit', p.profit],
          ['Market Saturation', p.saturation],
          ['Target Audience', p.targetAudience],
          ['Last Updated', p.lastUpdated]
        ].map(([l, v]) => `
          <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border)">
            <span style="font-size:12px;color:var(--text-light)">${l}</span>
            <span style="font-size:12px;font-weight:600">${v}</span>
          </div>
        `).join('')}
      </div>
    </div>
    <div style="margin-bottom:16px">
      <div style="font-size:11px;color:var(--text-light);margin-bottom:8px;font-weight:600;text-transform:uppercase">8-Week Trend</div>
      <div style="height:120px"><canvas id="modal-trend-chart"></canvas></div>
    </div>
    <div style="background:var(--primary-light);border-radius:10px;padding:14px;border-left:4px solid var(--primary)">
      <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:4px">💡 Opportunity Analysis</div>
      <div style="font-size:12px;color:var(--text-mid);line-height:1.6">${p.description}</div>
    </div>
    <div style="margin-top:16px">
      <div style="font-size:11px;color:var(--text-light);margin-bottom:8px;font-weight:600;text-transform:uppercase">Active Platforms</div>
      <div class="platforms">${p.platforms.map(pl => `<span class="platform-badge pb-${pl}" style="font-size:12px;padding:5px 12px">${getPlatformIcon(pl)} ${pl.charAt(0).toUpperCase()+pl.slice(1)}</span>`).join('')}</div>
    </div>
  `;
  modal.style.display = 'flex';
  setTimeout(() => Charts.productTrend('modal-trend-chart', p.trend_data), 100);
}

function closeModal() {
  document.getElementById('product-modal').style.display = 'none';
}

// ===== NEWS =====
function renderNews() {
  const tab = state.newsTab;
  let items = [];
  if (tab === 'all') items = [...NEWS.austria, ...NEWS.global];
  else if (tab === 'austria') items = NEWS.austria;
  else if (tab === 'global') items = NEWS.global;
  else if (tab === 'ecommerce') items = [...NEWS.austria, ...NEWS.global].filter(n => n.category === 'E-Commerce');
  else if (tab === 'realestate') items = [...NEWS.austria, ...NEWS.global].filter(n => n.category === 'Real Estate');

  const el = document.getElementById('news-list');
  if (!el) return;
  el.innerHTML = items.map((n, i) => `
    <div class="news-item fade-in" style="animation-delay:${i*0.05}s">
      <span class="news-emoji">${n.emoji}</span>
      <div class="news-body">
        <div class="news-source">
          <span class="tag">${n.tag}</span>
          <span style="margin-left:6px">${n.source}</span>
          <span style="margin-left:6px;padding:2px 8px;background:var(--bg);border-radius:5px;font-size:10px">${n.category}</span>
        </div>
        <div class="news-title">${n.titleEN || n.title}</div>
        <div style="font-size:11px;color:var(--text-mid);margin:4px 0;line-height:1.5">${n.detail}</div>
        <div class="news-meta">
          <span>🕒 ${n.time}</span>
          <span class="news-impact impact-${n.impact}">${n.impact.toUpperCase()} IMPACT</span>
        </div>
      </div>
    </div>
  `).join('');
}

function setNewsTab(tab) {
  state.newsTab = tab;
  document.querySelectorAll('.news-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  renderNews();
}

// ===== INVESTMENTS =====
function renderInvestments() {
  const grid = document.getElementById('investments-grid');
  if (!grid) return;
  grid.innerHTML = INVESTMENTS.map((inv, i) => `
    <div class="invest-card fade-in" style="animation-delay:${i*0.07}s">
      <div class="invest-header">
        <div>
          <div class="invest-type">${inv.typeEmoji} ${inv.type}</div>
          <div class="invest-title">${inv.title}</div>
        </div>
        <div class="invest-roi ${inv.roiClass}">${inv.roi}</div>
      </div>
      <div class="invest-location">📍 ${inv.location}</div>
      <div style="font-size:12px;color:var(--text-mid);margin-bottom:10px;line-height:1.5">${inv.description}</div>
      <div class="invest-tags">
        ${inv.tags.map(t => `<span class="invest-tag">${t}</span>`).join('')}
      </div>
      <div class="invest-stats">
        <div>
          <div class="invest-stat-label">Min. Invest</div>
          <div class="invest-stat-value" style="font-size:12px">${inv.stats.minInvest}</div>
        </div>
        <div>
          <div class="invest-stat-label">Rental Yield</div>
          <div class="invest-stat-value" style="font-size:12px;color:var(--primary)">${inv.stats.yield}</div>
        </div>
        <div>
          <div class="invest-stat-label">Appreciation</div>
          <div class="invest-stat-value" style="font-size:12px;color:#3B82F6">${inv.stats.appreciation}</div>
        </div>
      </div>
      <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:6px">
          <div style="font-size:11px;color:var(--text-light)">Opportunity Score:</div>
          <strong style="color:var(--primary)">${inv.score}/100</strong>
        </div>
        <button class="view-btn">Explore →</button>
      </div>
    </div>
  `).join('');
  Charts.realEstateChart('chart-real-estate');
}

// ===== MARKET =====
function initMarket() {
  Charts.marketChart('chart-market');
  renderTickers();
  renderSignals();
  Charts.platformPie('chart-platform-sources');
}

function renderTickers() {
  const el = document.getElementById('market-tickers');
  if (!el) return;
  el.innerHTML = MARKET_DATA.tickers.map(t => `
    <div class="ticker-item">
      <div class="ticker-name">${t.name}</div>
      <div class="ticker-price">${t.price}</div>
      <div class="ticker-change ${t.up ? 'ticker-up' : 'ticker-down'}">${t.up ? '▲' : '▼'} ${t.change}</div>
    </div>
  `).join('');
}

function renderSignals() {
  const el = document.getElementById('market-signals');
  if (!el) return;
  el.innerHTML = MARKET_DATA.signals.map(s => `
    <div class="signal-item fade-in">
      <div class="signal-dot ${s.type}"></div>
      <div class="signal-body">
        <div class="signal-text">${s.text}</div>
        <div class="signal-time">${s.time}</div>
      </div>
    </div>
  `).join('');
}

// ===== CALENDAR =====
function renderCalendar() {
  const el = document.getElementById('calendar-events');
  if (!el) return;
  el.innerHTML = CALENDAR_EVENTS.map(ev => `
    <div class="calendar-event fade-in">
      <div class="cal-time">${ev.time}</div>
      <div class="cal-flag">${ev.flag}</div>
      <div class="cal-body">
        <div class="cal-event-name">${ev.name}</div>
        <div class="cal-details">
          <span>Forecast: <span class="cal-forecast">${ev.forecast}</span></span>
          <span>Previous: ${ev.prev}</span>
          <span class="pill pill-${ev.currency === 'EUR' ? 'green' : 'blue'}" style="font-size:10px;padding:1px 7px">${ev.currency}</span>
        </div>
      </div>
      <div class="cal-impact-dots">
        ${[1,2,3].map(i => `<div class="dot ${i <= ev.impact ? 'filled' : ''} ${ev.impact === 3 && i <= 3 ? 'high' : ''}"></div>`).join('')}
      </div>
    </div>
  `).join('');
}

// ===== SCORING CRITERIA =====
function renderScoringCriteria() {
  const el = document.getElementById('scoring-criteria');
  if (!el) return;
  el.innerHTML = SCORING_CRITERIA.map(c => `
    <div class="gauge-row">
      <div class="gauge-label" style="min-width:200px">
        <span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c.color};margin-right:6px"></span>
        ${c.name}
      </div>
      <div class="gauge-track"><div class="gauge-fill" style="width:${c.weight*4}%;background:${c.color}"></div></div>
      <div class="gauge-score" style="color:${c.color}">${c.weight}%</div>
    </div>
  `).join('');
}

// ===== LIVE REFRESH SIMULATION =====
function simulateLiveData() {
  setInterval(() => {
    const scoreEl = document.getElementById('live-scan-count');
    if (scoreEl) {
      const current = parseInt(scoreEl.textContent.replace(/,/g, '')) || 2847;
      scoreEl.textContent = (current + Math.floor(Math.random() * 3)).toLocaleString();
    }
  }, 4000);

  setInterval(() => {
    const pulseEls = document.querySelectorAll('.live-indicator');
    pulseEls.forEach(el => {
      el.style.opacity = el.style.opacity === '0.3' ? '1' : '0.3';
    });
  }, 800);
}

// ===== SEARCH =====
function handleSearch(query) {
  state.searchQuery = query;
  if (state.currentView === 'products') renderProducts();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Nav clicks
  document.querySelectorAll('.nav-item[data-view]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.view));
  });

  // Search
  const searchInput = document.getElementById('global-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => handleSearch(e.target.value));
  }

  // Product filters
  document.querySelectorAll('.prod-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => setProductFilter(btn.dataset.filter));
  });

  // News tabs
  document.querySelectorAll('.news-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setNewsTab(btn.dataset.tab));
  });

  // Sort
  const sortSelect = document.getElementById('product-sort');
  if (sortSelect) sortSelect.addEventListener('change', e => setProductSort(e.target.value));

  // Modal close on backdrop
  const modal = document.getElementById('product-modal');
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // Initialize
  renderScoringCriteria();
  simulateLiveData();
  navigate('dashboard');

  // Hide loading
  setTimeout(() => {
    const loader = document.getElementById('loading-overlay');
    if (loader) { loader.style.opacity = '0'; setTimeout(() => loader.remove(), 500); }
  }, 1600);
});
