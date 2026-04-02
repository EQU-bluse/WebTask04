<script>
  import { searchStore } from '../stores';

  let searchValue = '';

  $: searchStore.setSearch(searchValue);
</script>

<header class="header">
  <div class="header-left">
    <div class="logo">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
      <span class="logo-text">门诊临床工作台</span>
    </div>
  </div>

  <div class="header-center">
    <div class="search-box">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        placeholder="搜索患者姓名、病历号、诊断..."
        bind:value={searchValue}
      />
    </div>
  </div>

  <div class="header-right">
    <button class="icon-btn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    </button>
    <div class="user-dropdown">
      <div class="avatar">张医生</div>
    </div>
  </div>
</header>

<style>
  .header {
    height: 60px;
    background: #fff;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    padding: 0 24px;
    justify-content: space-between;
  }

  .header-left {
    display: flex;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #2563eb;
    font-weight: 600;
    font-size: 18px;
  }

  .logo-text {
    color: #1f2937;
  }

  .header-center {
    flex: 1;
    max-width: 500px;
    margin: 0 40px;
  }

  .search-box {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f5f7fa;
    border-radius: 8px;
    padding: 10px 16px;
    color: #9ca3af;
  }

  .search-box input {
    border: none;
    background: transparent;
    outline: none;
    flex: 1;
    font-size: 14px;
    color: #374151;
  }

  .search-box input::placeholder {
    color: #9ca3af;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .icon-btn {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    border: none;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6b7280;
  }

  .icon-btn:hover {
    background: #f3f4f6;
    color: #374151;
  }

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
</style>
