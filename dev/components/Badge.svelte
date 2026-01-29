<script>
  export let variant = 'default';
  
  $: classes = `badge badge-${variant}`;
</script>

<span class={classes} {...$$restProps}>
  <slot />
</span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.625rem;
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 9999px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border: 1px solid;
  }
  
  .badge-default {
    background: var(--muted);
    color: var(--foreground);
    border-color: var(--border);
  }
  
  .badge-primary {
    background: var(--foreground);
    color: var(--background);
    border-color: var(--foreground);
  }
  
  .badge-outline {
    background: transparent;
    color: var(--foreground);
    border-color: var(--foreground);
  }
</style>
