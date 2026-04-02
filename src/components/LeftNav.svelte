<script>
  import { activeNav, focusedPatients, todayVisits } from '../stores/index.js';

  function setActiveNav(id) {
    $activeNav = id;
  }
</script>

<aside class="left-nav">
  <nav>
    <ul class="nav-list">
      <li>
        <button
          class="nav-item {$activeNav === 'dashboard' ? 'active' : ''}"
          on:click={() => setActiveNav('dashboard')}
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
            </svg>
          </span>
          <span class="nav-label">工作台</span>
        </button>
      </li>
      <li>
        <button
          class="nav-item {$activeNav === 'today' ? 'active' : ''}"
          on:click={() => setActiveNav('today')}
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </span>
          <span class="nav-label">今日就诊</span>
          <span class="nav-count">{$todayVisits.length}</span>
        </button>
      </li>
      <li>
        <button
          class="nav-item {$activeNav === 'followup' ? 'active' : ''}"
          on:click={() => setActiveNav('followup')}
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </span>
          <span class="nav-label">随访计划</span>
        </button>
      </li>
      <li>
        <button
          class="nav-item {$activeNav === 'focus' ? 'active' : ''}"
          on:click={() => setActiveNav('focus')}
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </span>
          <span class="nav-label">重点关注</span>
          <span class="nav-count">{$focusedPatients.length}</span>
        </button>
      </li>
      <li>
        <button
          class="nav-item {$activeNav === 'lab' ? 'active' : ''}"
          on:click={() => setActiveNav('lab')}
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
            </svg>
          </span>
          <span class="nav-label">检验检查</span>
        </button>
      </li>
      <li>
        <button
          class="nav-item {$activeNav === 'trash' ? 'active' : ''}"
          on:click={() => setActiveNav('trash')}
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              <line x1="10" y1="11" x2="10" y2="17"/>
              <line x1="14" y1="11" x2="14" y2="17"/>
            </svg>
          </span>
          <span class="nav-label">回收站</span>
        </button>
      </li>
    </ul>
  </nav>
</aside>

<style>
  .left-nav {
    width: 240px;
    height: 100%;
    background: white;
    border-right: 1px solid #e2e8f0;
    overflow-y: auto;
  }

  .nav-list {
    list-style: none;
    padding: 16px 0;
    margin: 0;
  }

  .nav-list li {
    margin: 0;
  }

  .nav-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 14px;
    color: #475569;
    transition: all 0.2s;
    text-align: left;
  }

  .nav-item:hover {
    background: #f1f5f9;
    color: #1e293b;
  }

  .nav-item.active {
    background: #eff6ff;
    color: #2563eb;
    font-weight: 500;
    border-right: 3px solid #2563eb;
  }

  .nav-icon {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .nav-icon svg {
    width: 20px;
    height: 20px;
  }

  .nav-label {
    flex: 1;
  }

  .nav-count {
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    background: #e2e8f0;
    color: #475569;
    font-size: 12px;
    font-weight: 500;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav-item.active .nav-count {
    background: #dbeafe;
    color: #2563eb;
  }
</style>
