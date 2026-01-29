<script>
  export let item, index;
  export let selected = false;
  
  import { createEventDispatcher } from "svelte";
  import Badge from "../components/Badge.svelte";
  
  const fire = createEventDispatcher();
  
  function handleClick() {
    fire("rowClick", item);
  }
</script>

<div
  class="item"
  class:selected
  role="button"
  tabindex="0"
  on:click={handleClick}
  on:keydown={(e) => e.key === 'Enter' && handleClick()}
>
  <div class="item-header">
    <div class="item-name">
      <span class="name-text">{item.name} {item.surname}</span>
      {#if selected}
        <Badge variant="primary" class="selected-badge">Selected</Badge>
      {/if}
    </div>
    <div class="item-id">
      <span class="id-label">ID</span>
      <span class="id-value">{index}</span>
    </div>
  </div>
  
  <div class="item-details">
    <div class="detail-item">
      <span class="detail-key">Username</span>
      <span class="detail-val">{item.username}</span>
    </div>
    <div class="detail-item">
      <span class="detail-key">Role</span>
      <Badge variant="outline">{item.role}</Badge>
    </div>
  </div>
  
  {#if item.password}
    <div class="item-footer">
      <div class="detail-item">
        <span class="detail-key">Password</span>
        <span class="detail-val password">{item.password}</span>
      </div>
    </div>
  {/if}
</div>

<style>
  .item {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border);
    background: var(--background);
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    animation: slideIn 0.2s ease-out;
  }
  
  .item:hover {
    background: var(--muted);
    transform: translateX(4px);
    border-left: 3px solid var(--foreground);
    padding-left: calc(1.5rem - 3px);
  }
  
  .item.selected {
    background: var(--foreground);
    color: var(--background);
    border-left: 4px solid var(--background);
    padding-left: calc(1.5rem - 4px);
  }
  
  .item.selected .detail-key,
  .item.selected .id-label {
    color: rgba(255, 255, 255, 0.7);
  }
  
  .item.selected .detail-val,
  .item.selected .id-value {
    color: var(--background);
  }
  
  .item.selected :global(.badge) {
    background: var(--background);
    color: var(--foreground);
    border-color: var(--background);
  }
  
  .item:focus-visible {
    outline: 2px solid var(--foreground);
    outline-offset: -2px;
  }
  
  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
    gap: 1rem;
  }
  
  .item-name {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: 1;
    min-width: 0;
  }
  
  .name-text {
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  .selected-badge {
    flex-shrink: 0;
  }
  
  .item-id {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;
    flex-shrink: 0;
  }
  
  .id-label {
    font-size: 0.625rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground);
  }
  
  .id-value {
    font-size: 1.25rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }
  
  .item-details {
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
    margin-bottom: 0.5rem;
  }
  
  .item-footer {
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--border);
  }
  
  .item.selected .item-footer {
    border-top-color: rgba(255, 255, 255, 0.2);
  }
  
  .detail-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .detail-key {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted-foreground);
  }
  
  .detail-val {
    font-size: 0.875rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  
  .detail-val.password {
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.1em;
  }
  
  @media (max-width: 768px) {
    .item {
      padding: 1rem;
    }
    
    .item-details {
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .item-header {
      flex-direction: column;
      align-items: flex-start;
    }
    
    .item-id {
      align-items: flex-start;
    }
  }
</style>
