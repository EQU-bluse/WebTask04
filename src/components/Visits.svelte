<script>
  import { searchStore } from '../stores';
  import { filterPatients } from '../utils/searchFilter';
  import { patients } from '../data/mockData';
  import PatientCard from './PatientCard.svelte';

  let searchTerm = '';
  let statusFilter = 'all';

  searchStore.subscribe(value => {
    searchTerm = value;
  });

  const statusOptions = [
    { value: 'all', label: '全部' },
    { value: 'waiting', label: '候诊中' },
    { value: 'in_progress', label: '就诊中' },
    { value: 'completed', label: '已完成' },
    { value: 'follow_up', label: '待随访' }
  ];

  $: filteredPatients = filterPatients(patients, searchTerm).filter(p => {
    if (statusFilter === 'all') return true;
    return p.status === statusFilter;
  });
</script>

<div class="visits">
  <div class="page-header">
    <h2>今日就诊</h2>
    <div class="filters">
      {#each statusOptions as option}
        <button
          class="filter-btn {statusFilter === option.value ? 'active' : ''}"
          on:click={() => statusFilter = option.value}
        >
          {option.label}
        </button>
      {/each}
    </div>
  </div>

  <div class="patients-grid">
    {#if filteredPatients.length === 0}
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <p>未找到匹配的患者</p>
      </div>
    {:else}
      {#each filteredPatients as patient}
        <PatientCard {patient} />
      {/each}
    {/if}
  </div>
</div>

<style>
  .visits {
    padding: 24px;
  }

  .page-header {
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 16px;
  }

  .filters {
    display: flex;
    gap: 8px;
  }

  .filter-btn {
    padding: 8px 16px;
    border-radius: 6px;
    border: 1px solid #e5e7eb;
    background: #fff;
    cursor: pointer;
    font-size: 14px;
    color: #6b7280;
    transition: all 0.2s;
  }

  .filter-btn:hover {
    border-color: #3b82f6;
    color: #3b82f6;
  }

  .filter-btn.active {
    background: #3b82f6;
    border-color: #3b82f6;
    color: #fff;
  }

  .patients-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 80px 20px;
    color: #9ca3af;
  }

  .empty-state svg {
    margin-bottom: 16px;
  }
</style>
