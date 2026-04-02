<script>
  import { searchStore } from '../stores/searchStore';
  let searchValue = '';

  searchStore.subscribe(value => {
    searchValue = value;
  });

  function handleSearch(e) {
    searchStore.setSearch(e.target.value);
  }

  function clearSearch() {
    searchStore.clear();
  }
</script>

<header class="header">
  <div class="header-left">
    <div class="logo">
      <span class="logo-icon">🏥</span>
      <span class="logo-text">门诊临床工作台</span>
    </div>
  </div>

  <div class="header-center">
    <div class="search-box">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
      <input
        type="text"
        placeholder="搜索患者、诊断、科室..."
        value={searchValue}
        on:input={handleSearch}
      />
      {#if searchValue}
        <button class="clear-btn" on:click={clearSearch}>✕</button>
      {/if}
    </div>
  </div>

  <div class="header-right">
    <button class="icon-btn">🔔</button>
    <div class="user-profile">
      <div class="avatar">👨‍⚕️</div>
      <div class="user-info">
        <div class="user-name">张医生</div>
        <div class="user-role">主任医师</div>
      </div>
    </div>
  </div>
</header>

<style>
  .header {
    height: 60px;
    background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
    display: flex;
    align-items: center;
    padding: 0 24px;
    color: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .header-left {
    display: flex;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .logo-icon {
    font-size: 24px;
  }

  .logo-text {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  .header-center {
    flex: 1;
    display: flex;
    justify-content: center;
    padding: 0 40px;
  }

  .search-box {
    position: relative;
    width: 400px;
    display: flex;
    align-items: center;
  }

  .search-icon {
    position: absolute;
    left: 12px;
    width: 18px;
    height: 18px;
    color: #9ca3af;
  }

  .search-box input {
    width: 100%;
    padding: 10px 12px 10px 40px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    background: rgba(255, 255, 255, 0.95);
    outline: none;
    transition: all 0.2s;
  }

  .search-box input:focus {
    background: white;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
  }

  .clear-btn {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    color: #9ca3af;
    cursor: pointer;
    font-size: 16px;
    padding: 0 4px;
  }

  .clear-btn:hover {
    color: #6b7280;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .icon-btn {
    background: rgba(255, 255, 255, 0.15);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 18px;
    transition: background 0.2s;
  }

  .icon-btn:hover {
    background: rgba(255, 255, 255, 0.25);
  }

  .user-profile {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 8px;
  }

  .avatar {
    font-size: 24px;
  }

  .user-info {
    line-height: 1.3;
  }

  .user-name {
    font-size: 14px;
    font-weight: 500;
  }

  .user-role {
    font-size: 12px;
    opacity: 0.85;
  }
</style>
