<script>
  import { navigationStore } from '../stores/navigationStore';
  import { menuItems } from '../data/mockData';

  let currentPage = 'workbench';

  navigationStore.subscribe(page => {
    currentPage = page;
  });

  function navigateTo(page) {
    navigationStore.setPage(page);
  }
</script>

<aside class="sidebar">
  <nav class="nav-menu">
    {#each menuItems as item}
      <button
        class="nav-item"
        class:active={currentPage === item.id}
        on:click={() => navigateTo(item.id)}
      >
        <span class="nav-icon">{item.icon}</span>
        <span class="nav-text">{item.name}</span>
      </button>
    {/each}
  </nav>
</aside>

<style>
  .sidebar {
    width: 200px;
    background: #fff;
    border-right: 1px solid #e5e7eb;
    padding: 16px 0;
  }

  .nav-menu {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 0 8px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border: none;
    background: transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
  }

  .nav-item:hover {
    background: #f3f4f6;
  }

  .nav-item.active {
    background: #eff6ff;
    color: #2563eb;
    font-weight: 500;
  }

  .nav-icon {
    font-size: 18px;
    width: 24px;
    text-align: center;
  }

  .nav-text {
    font-size: 14px;
  }
</style>
