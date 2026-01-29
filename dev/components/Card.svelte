<script>
  export let variant = 'default';
  
  $: classes = `card card-${variant}`;
</script>

<div class={classes} {...$$restProps}>
  <slot />
</div>

<style>
  .card {
    background: var(--card);
    color: var(--card-foreground);
    border: 2px solid var(--border);
    border-radius: var(--radius, 0.5rem);
    padding: 1.5rem;
    transition: all 0.2s ease;
  }
  
  .card-default {
    border-color: var(--border);
  }
  
  .card-outlined {
    border-color: var(--foreground);
    background: transparent;
  }
  
  .card:hover {
    border-color: var(--foreground);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
</style>
