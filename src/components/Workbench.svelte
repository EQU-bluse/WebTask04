<script>
  import { searchStore } from '../stores/searchStore';
  import { focusStore } from '../stores/focusStore';
  import { filterPatients } from '../utils/filter';
  import { patients, departmentNews } from '../data/mockData';
  import PatientCard from './PatientCard.svelte';

  let searchQuery = '';
  let focusedIds = [];

  searchStore.subscribe(q => searchQuery = q);
  focusStore.subscribe(ids => focusedIds = ids);

  $: filteredPatients = filterPatients(patients, searchQuery);
  $: focusedPatients = filterPatients(
    patients.filter(p => focusedIds.includes(p.id)),
    searchQuery
  );
  $: todayTodo = patients.slice(0, 5);
</script>

<div class="workbench">
  <div class="welcome-section">
    <div class="welcome-card">
      <div class="welcome-text">
        <h1>欢迎回来，张医生 👋</h1>
        <p>今天是 {new Date().toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      <div class="stats">
        <div class="stat-item">
          <div class="stat-number">{patients.length}</div>
          <div class="stat-label">今日就诊</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">{focusedIds.length}</div>
          <div class="stat-label">重点关注</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">{patients.filter(p => p.status === '就诊中').length}</div>
          <div class="stat-label">就诊中</div>
        </div>
      </div>
    </div>
  </div>

  <div class="content-grid">
    <div class="column-main">
      <div class="card">
        <div class="card-title">📋 今日待办</div>
        <div class="patient-grid">
          {#each todayTodo as patient}
            <PatientCard {patient} />
          {/each}
        </div>
      </div>

      <div class="card">
        <div class="card-title">⭐ 重点关注预览</div>
        {#if focusedPatients.length > 0}
          <div class="patient-grid">
            {#each focusedPatients as patient}
              <PatientCard {patient} />
            {/each}
          </div>
        {:else}
          <div class="empty-state">
            <p>暂无重点关注患者</p>
          </div>
        {/if}
      </div>
    </div>

    <div class="column-side">
      <div class="card">
        <div class="card-title">📢 科室动态</div>
        <div class="news-list">
          {#each departmentNews as news}
            <div class="news-item">
              <div class="news-title">{news.title}</div>
              <div class="news-meta">
                <span>{news.time}</span>
                <span>{news.author}</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <div class="card">
        <div class="card-title">📊 快捷统计</div>
        <div class="quick-stats">
          <div class="quick-stat">
            <div class="quick-stat-value">{Math.round(patients.length * 0.8)}</div>
            <div class="quick-stat-label">已完成就诊</div>
          </div>
          <div class="quick-stat">
            <div class="quick-stat-value">{Math.round(patients.length * 0.9)}</div>
            <div class="quick-stat-label">报告已阅</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .workbench {
    padding: 24px;
  }

  .welcome-section {
    margin-bottom: 24px;
  }

  .welcome-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    padding: 28px 32px;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .welcome-text h1 {
    font-size: 24px;
    margin-bottom: 8px;
    font-weight: 600;
  }

  .welcome-text p {
    font-size: 14px;
    opacity: 0.9;
  }

  .stats {
    display: flex;
    gap: 32px;
  }

  .stat-item {
    text-align: center;
  }

  .stat-number {
    font-size: 28px;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 4px;
  }

  .stat-label {
    font-size: 13px;
    opacity: 0.9;
  }

  .content-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
  }

  .patient-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .news-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .news-item {
    padding-bottom: 16px;
    border-bottom: 1px solid #f3f4f6;
  }

  .news-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .news-title {
    font-size: 14px;
    color: #374151;
    margin-bottom: 6px;
    line-height: 1.5;
  }

  .news-meta {
    font-size: 12px;
    color: #9ca3af;
    display: flex;
    gap: 12px;
  }

  .quick-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .quick-stat {
    text-align: center;
    padding: 16px;
    background: #f8fafc;
    border-radius: 8px;
  }

  .quick-stat-value {
    font-size: 24px;
    font-weight: 700;
    color: #2563eb;
    margin-bottom: 4px;
  }

  .quick-stat-label {
    font-size: 12px;
    color: #6b7280;
  }
</style>
