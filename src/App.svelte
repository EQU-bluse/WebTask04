<script>
  import { activeNav } from './stores/index.js';
  import TopNav from './components/TopNav.svelte';
  import LeftNav from './components/LeftNav.svelte';
  import Dashboard from './components/pages/Dashboard.svelte';
  import TodayVisits from './components/pages/TodayVisits.svelte';
  import FollowUp from './components/pages/FollowUp.svelte';
  import Focus from './components/pages/Focus.svelte';
  import Lab from './components/pages/Lab.svelte';
  import Trash from './components/pages/Trash.svelte';

  function getPageComponent() {
    switch ($activeNav) {
      case 'dashboard':
        return Dashboard;
      case 'today':
        return TodayVisits;
      case 'followup':
        return FollowUp;
      case 'focus':
        return Focus;
      case 'lab':
        return Lab;
      case 'trash':
        return Trash;
      default:
        return Dashboard;
    }
  }
</script>

<div class="app-container">
  <TopNav />
  <div class="main-content">
    <LeftNav />
    <main class="content-area">
      <svelte:component this={getPageComponent()} />
    </main>
  </div>
</div>
