<script>
  export let variant = 'default';
  export let size = 'default';
  export let disabled = false;
  export let type = 'button';
  
  $: classes = `btn btn-${variant} btn-${size} ${disabled ? 'disabled' : ''}`;
</script>

<button
  {type}
  {disabled}
  class={classes}
  on:click
  {...$$restProps}
>
  <slot />
</button>

<style>
  .btn {
    font-family: inherit;
    font-weight: 500;
    border-radius: var(--radius, 0.5rem);
    border: 2px solid var(--foreground);
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 0.875rem;
  }
  
  .btn:not(.disabled):hover {
    transform: translate(-2px, -2px);
    box-shadow: 4px 4px 0 var(--foreground);
  }
  
  .btn:not(.disabled):active {
    transform: translate(0, 0);
    box-shadow: 2px 2px 0 var(--foreground);
  }
  
  .btn-default {
    background: var(--background);
    color: var(--foreground);
    border-color: var(--foreground);
  }
  
  .btn-primary {
    background: var(--foreground);
    color: var(--background);
    border-color: var(--foreground);
  }
  
  .btn-secondary {
    background: var(--muted);
    color: var(--foreground);
    border-color: var(--border);
  }
  
  .btn-ghost {
    background: transparent;
    color: var(--foreground);
    border-color: transparent;
  }
  
  .btn-sm {
    padding: 0.375rem 0.75rem;
    font-size: 0.75rem;
  }
  
  .btn-default {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }
  
  .btn-lg {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
  }
  
  .btn.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
</style>
