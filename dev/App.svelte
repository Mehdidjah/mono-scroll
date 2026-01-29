<script>
  import VirtualList from "../src/index.js";
  import TargetComponent from "./helpers/TargetComponent.svelte";
  import data from "./helpers/data.js";
  import Button from "./components/Button.svelte";
  import Card from "./components/Card.svelte";
  import Input from "./components/Input.svelte";
  import Badge from "./components/Badge.svelte";
  import { onMount } from "svelte";
  
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  let records = data;
  let height = 700;
  let loading = false;
  let searchQuery = "";
  let selectedRole = "all";
  let selectedItem = null;
  let performanceMetrics = {
    renderTime: 0,
    visibleItems: 0,
    totalItems: 0
  };
  let itemCount = 100;
  
  let _items = new Array(itemCount)
    .fill()
    .map(() => records[Math.floor(Math.random() * records.length)]);

  let start = 0;
  let end = 0;
  
  let renderStartTime = 0;

  $: filteredItems = (_items || []).filter(item => {
    if (!item) return false;
    const matchesSearch = !searchQuery || 
      `${item.name || ''} ${item.surname || ''} ${item.username || ''} ${item.role || ''}`.toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "all" || item.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  $: {
    if (end === filteredItems.length - 10 && !loading) {
      loadMore();
    }
  }
  
  $: performanceMetrics = {
    renderTime: performanceMetrics.renderTime,
    visibleItems: end - start,
    totalItems: filteredItems.length
  };
  
  $: uniqueRoles = [...new Set(_items.map(item => item.role))].sort();

  onMount(() => {
    renderStartTime = performance.now();
  });

  const loadMore = async () => {
    loading = true;
    await sleep(800);
    let itemsToAdd = records.sort(() => 0.5 - Math.random()).slice(0, 20);
    _items = [..._items, ...itemsToAdd];
    loading = false;
  };

  function rowClicked(e) {
    selectedItem = e.detail;
  }
  
  function clearSelection() {
    selectedItem = null;
  }
  
  function generateItems(count) {
    itemCount = count;
    _items = new Array(count)
      .fill()
      .map(() => records[Math.floor(Math.random() * records.length)]);
    selectedItem = null;
  }
  
  function clearSearch() {
    searchQuery = "";
  }
  
  $: if (start > 0 || end > 0) {
    performanceMetrics.renderTime = Math.round(performance.now() - renderStartTime);
  }
</script>

<!-- App Container -->
<div class="app-container">
  <header class="header">
    <div class="header-content">
      <div class="header-title">
        <h1>Virtual List</h1>
        <p class="subtitle">High-performance data rendering</p>
      </div>
      <div class="header-stats">
        <Badge variant="outline">{filteredItems.length} items</Badge>
        <Badge variant="primary">{end - start} visible</Badge>
      </div>
    </div>
  </header>

  <main class="main-content">
    <div class="controls-panel">
      <Card variant="outlined">
        <div class="controls-grid">
          <div class="control-group">
            <label for="search-input">Search</label>
            <div class="input-group">
              <Input
                id="search-input"
                type="text"
                placeholder="Search by name, username, or role..."
                bind:value={searchQuery}
              />
              {#if searchQuery}
                <Button variant="ghost" size="sm" on:click={clearSearch}>×</Button>
              {/if}
            </div>
          </div>
          
          <div class="control-group">
            <div class="label-text">Filter by Role</div>
            <div class="filter-buttons">
              <Button
                variant={selectedRole === "all" ? "primary" : "secondary"}
                size="sm"
                on:click={() => selectedRole = "all"}
              >
                All
              </Button>
              {#each uniqueRoles as role}
                <Button
                  variant={selectedRole === role ? "primary" : "secondary"}
                  size="sm"
                  on:click={() => selectedRole = role}
                >
                  {role}
                </Button>
              {/each}
            </div>
          </div>
          
          <div class="control-group">
            <div class="label-text">Generate Items</div>
            <div class="button-group">
              <Button variant="secondary" size="sm" on:click={() => generateItems(50)}>50</Button>
              <Button variant="secondary" size="sm" on:click={() => generateItems(100)}>100</Button>
              <Button variant="secondary" size="sm" on:click={() => generateItems(500)}>500</Button>
              <Button variant="secondary" size="sm" on:click={() => generateItems(1000)}>1000</Button>
            </div>
          </div>
        </div>
      </Card>
      
      <Card variant="outlined" class="metrics-card">
        <h3>Performance</h3>
        <div class="metrics-grid">
          <div class="metric">
            <span class="metric-label">Render Time</span>
            <span class="metric-value">{performanceMetrics.renderTime}ms</span>
          </div>
          <div class="metric">
            <span class="metric-label">Visible Items</span>
            <span class="metric-value">{performanceMetrics.visibleItems}</span>
          </div>
          <div class="metric">
            <span class="metric-label">Total Items</span>
            <span class="metric-value">{performanceMetrics.totalItems}</span>
          </div>
        </div>
      </Card>
    </div>

    <div class="list-container">
      <Card variant="outlined" class="list-card">
        <div class="list-header">
          <div class="list-info">
            <span class="list-range">Showing {start + 1}-{Math.min(end, filteredItems.length)} of {filteredItems.length}</span>
            {#if loading}
              <Badge variant="default">Loading...</Badge>
            {/if}
          </div>
        </div>
        <div
          class="virtual-list-wrapper"
          style="height:{height}px;"
        >
          <VirtualList items={filteredItems} bind:start bind:end let:item let:index>
            <TargetComponent 
              {item} 
              {index} 
              selected={selectedItem?.id === item.id}
              on:rowClick={rowClicked} 
            />
          </VirtualList>
        </div>
      </Card>
      
      {#if selectedItem}
        <Card variant="outlined" class="details-card animate-fade-in">
          <div class="details-header">
            <h3>Item Details</h3>
            <Button variant="ghost" size="sm" on:click={clearSelection}>×</Button>
          </div>
          <div class="details-content">
            <div class="detail-row">
              <span class="detail-label">Name:</span>
              <span class="detail-value">{selectedItem.name} {selectedItem.surname}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Username:</span>
              <span class="detail-value">{selectedItem.username}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Role:</span>
              <Badge variant="primary">{selectedItem.role}</Badge>
            </div>
            {#if selectedItem.password}
              <div class="detail-row">
                <span class="detail-label">Password:</span>
                <span class="detail-value">{selectedItem.password}</span>
              </div>
            {/if}
          </div>
        </Card>
      {/if}
    </div>
  </main>
</div>

<style>
  .app-container {
    min-height: 100vh;
    width: 100%;
    background: var(--background);
    display: flex;
    flex-direction: column;
    position: relative;
  }
  
  .header {
    border-bottom: 2px solid var(--foreground);
    padding: 2rem;
    background: var(--background);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  
  .header-content {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .header-title h1 {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.25rem;
    letter-spacing: -0.03em;
  }
  
  .subtitle {
    font-size: 0.875rem;
    color: var(--muted-foreground);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  
  .header-stats {
    display: flex;
    gap: 0.5rem;
  }
  
  .main-content {
    flex: 1;
    max-width: 1400px;
    margin: 0 auto;
    padding: 2rem;
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 2rem;
    width: 100%;
  }
  
  .controls-panel {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    position: sticky;
    top: calc(2rem + 120px);
    height: fit-content;
    max-height: calc(100vh - 140px);
    overflow-y: auto;
  }
  
  .controls-grid {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .control-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .control-group label,
  .control-group .label-text {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground);
  }
  
  .input-group {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  
  .input-group :global(.input) {
    flex: 1;
  }
  
  .filter-buttons,
  .button-group {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .metrics-card {
    margin-top: auto;
  }
  
  .metrics-card :global(h3) {
    font-size: 0.875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1rem;
  }
  
  .metrics-grid {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .metric {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--border);
  }
  
  .metric:last-child {
    border-bottom: none;
  }
  
  .metric-label {
    font-size: 0.75rem;
    color: var(--muted-foreground);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  
  .metric-value {
    font-size: 1rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  
  .list-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .list-card :global(*) {
    /* Card content styles */
  }
  
  .list-header {
    padding: 1rem 1.5rem;
    border-bottom: 2px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .list-info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .list-range {
    font-size: 0.875rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  
  .virtual-list-wrapper {
    position: relative;
    width: 100%;
  }
  
  .details-card {
    animation: fadeIn 0.3s ease-out;
  }
  
  .details-card :global(.details-header) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--border);
  }
  
  .details-header h3 {
    font-size: 1rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  
  .details-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .detail-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0;
  }
  
  .detail-label {
    font-size: 0.875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted-foreground);
  }
  
  .detail-value {
    font-size: 0.875rem;
    font-weight: 500;
  }
  
  @media (max-width: 1024px) {
    .main-content {
      grid-template-columns: 1fr;
    }
    
    .controls-panel {
      position: static;
      max-height: none;
    }
  }
  
  @media (max-width: 768px) {
    .header {
      padding: 1.5rem;
    }
    
    .main-content {
      padding: 1rem;
      gap: 1rem;
    }
    
    .header-title h1 {
      font-size: 1.5rem;
    }
  }
</style>
