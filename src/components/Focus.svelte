<script>
  import { searchStore } from '../stores/searchStore';
  import { focusStore } from '../stores/focusStore';
  import { filterPatients } from '../utils/filter';
  import { patients } from '../data/mockData';
  import PatientCard from './PatientCard.svelte';

  let searchQuery = '';
  let focusedIds = [];

  searchStore.subscribe(q => searchQuery = q);
  focusStore.subscribe(ids => focusedIds = ids);

  $: focusedPatients = filterPatients(
    patients.filter(p => focusedIds.includes(p.id)),
    searchQuery
  );
</script>

<div class="focus">
  <div class="page-header">
    <h2>⭐ 重点关注</h2>
    <div class="page-stats">
      共 <span class="highlight">{focusedPatients.length}</span> 位关注患者
    </div>
  </div>

  {#if focusedPatients.length > 0}
    <div class="patient-grid">
      {#each focusedPatients as patient}
        <PatientCard {patient} />
      {/each}
    </div>
  {:else}
    <div class="empty-state">
      <p>暂无重点关注患者</p>
      <p class="hint">可以在患者卡片上点击星标添加关注</p>
    </div>
  {/if}
</div>

<style>
  .focus {
    padding: 24px;
  }

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .page-header h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1f2937;
  }

  .page-stats {
    font-size: 14px;
    color: #6b7280;
  }

  .highlight {
    color: #2563eb;
    font-weight: 600;
  }

  .patient-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .empty-state .hint {
    font-size: 13px;
    color: #9ca3af;
    margin-top: 8px;
  }
</style>
