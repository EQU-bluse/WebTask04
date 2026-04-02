<script>
  import {
    patients,
    focusedPatients,
    todayVisits,
    todos,
    departmentNews,
    searchQuery,
  } from '../../stores/index.js';
  import { filterPatients } from '../../utils/searchFilter.js';
  import { toggleFocus } from '../../utils/focusManager.js';

  function handleToggleFocus(patientId) {
    patients.update((p) => toggleFocus(p, patientId));
  }

  function toggleTodo(todoId) {
    todos.update((list) =>
      list.map((todo) =>
        todo.id === todoId
          ? { ...todo, status: todo.status === 'pending' ? 'completed' : 'pending' }
          : todo
      )
    );
  }

  $: filteredPatients = filterPatients($patients, $searchQuery);
  $: pendingTodos = $todos.filter((t) => t.status === 'pending');
</script>

<div class="dashboard">
  <section class="welcome-section">
    <div class="welcome-content">
      <h2>早上好，张医生！</h2>
      <p>今天是 {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
    </div>
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-value">{todayVisits.length}</div>
        <div class="stat-label">今日待诊</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{focusedPatients.length}</div>
        <div class="stat-label">重点关注</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{pendingTodos.length}</div>
        <div class="stat-label">待办事项</div>
      </div>
    </div>
  </section>

  <div class="dashboard-grid">
    <section class="section-card today-todos">
      <div class="section-header">
        <h3>今日待办</h3>
        <span class="count-badge">{$todos.length}</span>
      </div>
      <div class="todo-list">
        {#each $todos as todo}
          <div class="todo-item" class:completed={todo.status === 'completed'}>
            <button class="todo-checkbox" on:click={() => toggleTodo(todo.id)}>
              {#if todo.status === 'completed'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              {/if}
            </button>
            <span class="todo-text">{todo.content}</span>
            <span class="priority priority-{todo.priority}">
              {todo.priority === 'high' ? '高' : todo.priority === 'medium' ? '中' : '低'}
            </span>
          </div>
        {/each}
      </div>
    </section>

    <section class="section-card focus-preview">
      <div class="section-header">
        <h3>重点关注预览</h3>
        <span class="count-badge">{focusedPatients.length}</span>
      </div>
      {#if focusedPatients.length > 0}
        <div class="patient-list">
          {#each $focusedPatients.slice(0, 4) as patient}
            <div class="patient-item">
              <button
                class="focus-btn focused"
                on:click={() => handleToggleFocus(patient.id)}
                title="取消关注"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </button>
              <div class="patient-info">
                <div class="patient-name">{patient.name}</div>
                <div class="patient-meta">
                  <span>{patient.department}</span>
                  <span>•</span>
                  <span>{patient.diagnosis}</span>
                </div>
              </div>
              <span class="status-badge status-{patient.status}">{patient.status}</span>
            </div>
          {/each}
        </div>
      {:else}
        <div class="empty-state">
          <p>暂无重点关注患者</p>
        </div>
      {/if}
    </section>

    <section class="section-card department-news full-width">
      <div class="section-header">
        <h3>科室动态</h3>
      </div>
      <div class="news-list">
        {#each $departmentNews as news}
          <div class="news-item">
            <span class="news-type type-{news.type}">{news.type}</span>
            <div class="news-content">
              <h4>{news.title}</h4>
              <p>{news.content}</p>
            </div>
            <span class="news-time">{news.time}</span>
          </div>
        {/each}
      </div>
    </section>
  </div>
</div>

<style>
  .dashboard {
    padding: 24px;
    overflow-y: auto;
  }

  .welcome-section {
    background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .welcome-content h2 {
    color: white;
    font-size: 24px;
    margin: 0 0 8px 0;
  }

  .welcome-content p {
    color: rgba(255, 255, 255, 0.85);
    font-size: 14px;
    margin: 0;
  }

  .stats-cards {
    display: flex;
    gap: 16px;
  }

  .stat-card {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    border-radius: 8px;
    padding: 16px 24px;
    text-align: center;
    min-width: 100px;
  }

  .stat-value {
    color: white;
    font-size: 32px;
    font-weight: 700;
  }

  .stat-label {
    color: rgba(255, 255, 255, 0.9);
    font-size: 13px;
  }

  .dashboard-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }

  .full-width {
    grid-column: 1 / -1;
  }

  .section-card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  }

  .section-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }

  .section-header h3 {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0;
  }

  .count-badge {
    background: #e2e8f0;
    color: #475569;
    font-size: 12px;
    font-weight: 500;
    padding: 2px 8px;
    border-radius: 10px;
  }

  .todo-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .todo-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #f8fafc;
    border-radius: 8px;
    transition: background 0.2s;
  }

  .todo-item:hover {
    background: #f1f5f9;
  }

  .todo-item.completed {
    opacity: 0.6;
  }

  .todo-item.completed .todo-text {
    text-decoration: line-through;
  }

  .todo-checkbox {
    width: 20px;
    height: 20px;
    border: 2px solid #cbd5e1;
    border-radius: 4px;
    background: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    transition: all 0.2s;
    flex-shrink: 0;
  }

  .todo-checkbox:hover {
    border-color: #2563eb;
  }

  .todo-item.completed .todo-checkbox {
    background: #2563eb;
    border-color: #2563eb;
    color: white;
  }

  .todo-checkbox svg {
    width: 14px;
    height: 14px;
  }

  .todo-text {
    flex: 1;
    font-size: 14px;
    color: #334155;
  }

  .priority {
    font-size: 12px;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: 500;
  }

  .priority-high {
    background: #fef2f2;
    color: #dc2626;
  }

  .priority-medium {
    background: #fffbeb;
    color: #d97706;
  }

  .priority-low {
    background: #f0fdf4;
    color: #16a34a;
  }

  .patient-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .patient-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #f8fafc;
    border-radius: 8px;
  }

  .focus-btn {
    width: 24px;
    height: 24px;
    border: none;
    background: none;
    cursor: pointer;
    padding: 0;
    color: #cbd5e1;
    transition: color 0.2s;
    flex-shrink: 0;
  }

  .focus-btn:hover {
    color: #f59e0b;
  }

  .focus-btn.focused {
    color: #f59e0b;
  }

  .focus-btn svg {
    width: 20px;
    height: 20px;
  }

  .patient-info {
    flex: 1;
    min-width: 0;
  }

  .patient-name {
    font-size: 14px;
    font-weight: 500;
    color: #1e293b;
  }

  .patient-meta {
    font-size: 12px;
    color: #64748b;
    display: flex;
    gap: 6px;
    margin-top: 2px;
  }

  .status-badge {
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 12px;
    font-weight: 500;
  }

  .status-待就诊 {
    background: #e0e7ff;
    color: #4338ca;
  }

  .status-就诊中 {
    background: #dbeafe;
    color: #1d4ed8;
  }

  .status-已完成 {
    background: #dcfce7;
    color: #15803d;
  }

  .empty-state {
    text-align: center;
    padding: 32px;
    color: #64748b;
  }

  .news-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .news-item {
    display: flex;
    gap: 16px;
    padding: 16px;
    background: #f8fafc;
    border-radius: 8px;
  }

  .news-type {
    flex-shrink: 0;
    font-size: 12px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 4px;
  }

  .type-通知 {
    background: #dbeafe;
    color: #1d4ed8;
  }

  .type-学习 {
    background: #fef3c7;
    color: #b45309;
  }

  .type-统计 {
    background: #dcfce7;
    color: #15803d;
  }

  .news-content {
    flex: 1;
  }

  .news-content h4 {
    font-size: 14px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 4px 0;
  }

  .news-content p {
    font-size: 13px;
    color: #64748b;
    margin: 0;
  }

  .news-time {
    flex-shrink: 0;
    font-size: 12px;
    color: #94a3b8;
  }
</style>
