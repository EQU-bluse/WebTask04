<script>
  import { searchStore } from '../stores/searchStore';
  import { filterPatients } from '../utils/filter';
  import { patients } from '../data/mockData';
  import PatientCard from './PatientCard.svelte';

  let searchQuery = '';
  searchStore.subscribe(q => searchQuery = q);

  $: filteredPatients = filterPatients(patients, searchQuery);
</script>

<div class="today-visit">
  <div class="page-header">
    <h2>📋 今日就诊</h2>
    <div class="page-stats">
      共 <span class="highlight">{filteredPatients.length}</span> 位患者
    </div>
  </div>

  {#if filteredPatients.length > 0}
    <div class="patient-grid">
      {#each filteredPatients as patient}
        <PatientCard {patient} />
      {/each}
    </div>
  {:else}
    <div class="empty-state">
      <p>未找到匹配的患者</p>
    </div>
  {/if}
</div>

<style>
  .today-visit {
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
</style>
