<script>
  export let type = 'text';
  export let placeholder = '';
  export let value = '';
  export let disabled = false;
</script>

<input
  {type}
  {placeholder}
  {value}
  {disabled}
  class="input"
  on:input
  on:change
  {...$$restProps}
/>

<style>
  .input {
    width: 100%;
    padding: 0.625rem 0.875rem;
    font-family: inherit;
    font-size: 0.875rem;
    background: var(--background);
    color: var(--foreground);
    border: 2px solid var(--border);
    border-radius: var(--radius, 0.5rem);
    transition: all 0.2s ease;
  }
  
  .input:focus {
    outline: none;
    border-color: var(--foreground);
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
  }
  
  .input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--muted);
  }
  
  .input::placeholder {
    color: var(--muted-foreground);
  }
</style>
