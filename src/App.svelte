<script>
  import { navigationStore } from './stores';
  import Header from './components/Header.svelte';
  import Sidebar from './components/Sidebar.svelte';
  import Workbench from './components/Workbench.svelte';
  import Visits from './components/Visits.svelte';
  import FollowUp from './components/FollowUp.svelte';
  import Starred from './components/Starred.svelte';
  import LabTests from './components/LabTests.svelte';
  import Trash from './components/Trash.svelte';

  let currentNav = 'workbench';

  navigationStore.subscribe(value => {
    currentNav = value;
  });

  $: currentPage = (() => {
    switch (currentNav) {
      case 'workbench':
        return Workbench;
      case 'visits':
        return Visits;
      case 'followup':
        return FollowUp;
      case 'starred':
        return Starred;
      case 'labs':
        return LabTests;
      case 'trash':
        return Trash;
      default:
        return Workbench;
    }
  })();
</script>

<div class="app">
  <Header />
  <div class="main-layout">
    <Sidebar />
    <main class="content">
      <svelte:component this={currentPage} />
    </main>
  </div>
</div>

<style>
  .app {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .main-layout {
    display: flex;
    flex: 1;
    overflow: hidden;
  }

  .content {
    flex: 1;
    overflow-y: auto;
    background-color: #f5f7fa;
  }
</style>
