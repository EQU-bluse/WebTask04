<script>
  import { searchStore, starredPatients } from '../stores';
  import { filterPatients } from '../utils/searchFilter';
  import PatientCard from './PatientCard.svelte';

  let searchTerm = '';

  searchStore.subscribe(value => {
    searchTerm = value;
  });

  $: filteredPatients = filterPatients($starredPatients, searchTerm);
</script>

<div class="starred">
  <div class="page-header">
    <h2>重点关注</h2>
    <p class="page-desc">共关注 {$starredPatients.length} 位患者</p>
  </div>

  <div class="patients-grid">
    {#if filteredPatients.length === 0}
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
        <p>暂无关注的患者</p>
        <p class="empty-hint">在患者卡片点击星标即可添加关注</p>
      </div>
    {:else}
      {#each filteredPatients as patient}
        <PatientCard {patient} />
      {/each}
    {/if}
  </div>
</div>

<style>
  .starred {
    padding: 24px;
  }

  .page-header {
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 4px;
  }

  .page-desc {
    font-size: 14px;
    color: #6b7280;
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

  .empty-hint {
    font-size: 13px;
    margin-top: 8px;
  }
</style>
