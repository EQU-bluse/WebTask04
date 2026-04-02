<script>
  import { searchQuery } from '../stores/index.js';

  let localSearch = '';

  function handleSearch(e) {
    localSearch = e.target.value;
    $searchQuery = localSearch;
  }

  function clearSearch() {
    localSearch = '';
    $searchQuery = '';
  }
</script>

<header class="top-nav">
  <div class="logo-section">
    <div class="logo-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    </div>
    <h1 class="app-name">门诊临床工作台</h1>
  </div>

  <div class="search-section">
    <div class="search-box">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
      <input
        type="text"
        placeholder="搜索患者姓名、ID、科室..."
        value={localSearch}
        on:input={handleSearch}
      />
      {#if localSearch}
        <button class="clear-btn" on:click={clearSearch}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      {/if}
    </div>
  </div>

  <div class="user-section">
    <div class="notifications">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
      <span class="badge">3</span>
    </div>
    <div class="user-info">
      <div class="avatar">张</div>
      <div class="user-details">
        <span class="user-name">张医生</span>
        <span class="user-role">主任医师</span>
      </div>
    </div>
  </div>
</header>

<style>
  .top-nav {
    height: 64px;
    background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .logo-section {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo-icon {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }

  .logo-icon svg {
    width: 24px;
    height: 24px;
  }

  .app-name {
    color: white;
    font-size: 20px;
    font-weight: 600;
    margin: 0;
  }

  .search-section {
    flex: 1;
    max-width: 500px;
    margin: 0 40px;
  }

  .search-box {
    position: relative;
    display: flex;
    align-items: center;
  }

  .search-icon {
    position: absolute;
    left: 12px;
    width: 20px;
    height: 20px;
    color: #94a3b8;
  }

  .search-box input {
    width: 100%;
    padding: 10px 40px 10px 44px;
    border: none;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.95);
    font-size: 14px;
    outline: none;
    transition: box-shadow 0.2s;
  }

  .search-box input:focus {
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
  }

  .clear-btn {
    position: absolute;
    right: 10px;
    width: 24px;
    height: 24px;
    border: none;
    background: none;
    cursor: pointer;
    color: #94a3b8;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    transition: background 0.2s;
  }

  .clear-btn:hover {
    background: #f1f5f9;
  }

  .clear-btn svg {
    width: 16px;
    height: 16px;
  }

  .user-section {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .notifications {
    position: relative;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    cursor: pointer;
    color: white;
    transition: background 0.2s;
  }

  .notifications:hover {
    background: rgba(255, 255, 255, 0.2);
  }

  .notifications svg {
    width: 22px;
    height: 22px;
  }

  .badge {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 18px;
    height: 18px;
    background: #ef4444;
    color: white;
    font-size: 11px;
    font-weight: 600;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    padding: 6px 12px;
    border-radius: 8px;
    transition: background 0.2s;
  }

  .user-info:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  .avatar {
    width: 40px;
    height: 40px;
    background: #f59e0b;
    color: white;
    font-size: 16px;
    font-weight: 600;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .user-details {
    display: flex;
    flex-direction: column;
  }

  .user-name {
    color: white;
    font-size: 14px;
    font-weight: 500;
  }

  .user-role {
    color: rgba(255, 255, 255, 0.8);
    font-size: 12px;
  }
</style>
