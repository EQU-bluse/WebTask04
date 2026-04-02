<script>
  import { navigationStore } from './stores/navigationStore';
  import Header from './components/Header.svelte';
  import Sidebar from './components/Sidebar.svelte';
  import Workbench from './components/Workbench.svelte';
  import TodayVisit from './components/TodayVisit.svelte';
  import FollowUp from './components/FollowUp.svelte';
  import Focus from './components/Focus.svelte';
  import LabTests from './components/LabTests.svelte';
  import Trash from './components/Trash.svelte';

  let currentPage = 'workbench';

  navigationStore.subscribe(page => {
    currentPage = page;
  });
</script>

<div class="app">
  <Header />
  <div class="main-layout">
    <Sidebar />
    <main class="content">
      {#if currentPage === 'workbench'}
        <Workbench />
      {:else if currentPage === 'today'}
        <TodayVisit />
      {:else if currentPage === 'followup'}
        <FollowUp />
      {:else if currentPage === 'focus'}
        <Focus />
      {:else if currentPage === 'lab'}
        <LabTests />
      {:else if currentPage === 'trash'}
        <Trash />
      {/if}
    </main>
  </div>
</div>

<style>
  .app {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
  }

  .main-layout {
    display: flex;
    flex: 1;
    overflow: hidden;
  }

  .content {
    flex: 1;
    overflow-y: auto;
    background: #f5f7fa;
  }
</style>
