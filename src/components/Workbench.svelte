<script>
  import { searchStore, starredPatients } from '../stores';
  import { filterPatients } from '../utils/searchFilter';
  import { patients, departmentNews } from '../data/mockData';
  import PatientCard from './PatientCard.svelte';

  let searchTerm = '';

  searchStore.subscribe(value => {
    searchTerm = value;
  });

  $: filteredPatients = filterPatients(patients, searchTerm);
  $: todayTasks = filteredPatients.filter(p => p.status !== 'completed').slice(0, 5);
  $: starredList = filterPatients($starredPatients, searchTerm);

  const stats = [
    { label: '今日就诊', value: patients.length, color: '#3b82f6' },
    { label: '待诊患者', value: patients.filter(p => p.status === 'waiting').length, color: '#f59e0b' },
    { label: '就诊中', value: patients.filter(p => p.status === 'in_progress').length, color: '#10b981' },
    { label: '重点关注', value: $starredPatients.length, color: '#ef4444' }
  ];
</script>

<div class="workbench">
  <div class="welcome-banner">
    <div class="welcome-content">
      <h1>早上好，张医生</h1>
      <p>今天是 {new Date().toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
    <div class="welcome-icon">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
  </div>

  <div class="stats-grid">
    {#each stats as stat}
      <div class="stat-card" style="--stat-color: {stat.color}">
        <div class="stat-value">{stat.value}</div>
        <div class="stat-label">{stat.label}</div>
      </div>
    {/each}
  </div>

  <div class="content-grid">
    <div class="card">
      <div class="card-title">
        <span>今日待办</span>
        <button class="btn btn-text">查看全部</button>
      </div>
      {#if todayTasks.length === 0}
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p>暂无待办任务</p>
        </div>
      {:else}
        {#each todayTasks as patient}
          <div class="list-item">
            <div>
              <div class="patient-name">{patient.name}</div>
              <div class="patient-desc">{patient.diagnosis} · {patient.visitTime}</div>
            </div>
            <span class="badge badge-{patient.status}">
              {patient.status === 'waiting' ? '候诊中' : patient.status === 'in_progress' ? '就诊中' : '待随访'}
            </span>
          </div>
        {/each}
      {/if}
    </div>

    <div class="card">
      <div class="card-title">
        <span>重点关注</span>
        <button class="btn btn-text">查看全部</button>
      </div>
      {#if starredList.length === 0}
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <p>暂无关注患者</p>
        </div>
      {:else}
        {#each starredList as patient}
          <div class="list-item">
            <div>
              <div class="patient-name">{patient.name}</div>
              <div class="patient-desc">{patient.diagnosis}</div>
            </div>
          </div>
        {/each}
      {/if}
    </div>

    <div class="card">
      <div class="card-title">科室动态</div>
      {#each departmentNews as news}
        <div class="list-item">
          <div>
            <div class="news-title">{news.title}</div>
            <div class="news-meta">{news.date} · {news.author}</div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .workbench {
    padding: 24px;
  }

  .welcome-banner {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    padding: 32px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .welcome-banner h1 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .welcome-banner p {
    opacity: 0.9;
    font-size: 14px;
  }

  .welcome-icon {
    opacity: 0.3;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    text-align: center;
    border-left: 4px solid var(--stat-color);
  }

  .stat-value {
    font-size: 32px;
    font-weight: 700;
    color: var(--stat-color);
    margin-bottom: 4px;
  }

  .stat-label {
    font-size: 14px;
    color: #6b7280;
  }

  .content-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  .patient-name {
    font-size: 14px;
    font-weight: 500;
    color: #1f2937;
    margin-bottom: 4px;
  }

  .patient-desc {
    font-size: 12px;
    color: #6b7280;
  }

  .news-title {
    font-size: 14px;
    color: #1f2937;
    margin-bottom: 4px;
  }

  .news-meta {
    font-size: 12px;
    color: #9ca3af;
  }
</style>
