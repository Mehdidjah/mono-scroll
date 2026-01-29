<script>
  import { onMount, tick } from "svelte";

  export let items = [],
    height = "100%",

    start = 0,

    end = 0;

  let ELEMENT, //whole wrapping ELEMENT
    viewportHeight = 0, //height of the viewport
    ROWS_CONTAINER, //container for rows
    itemRows = [], //array of rows
    top = 0,
    bottom = 0,
    heightMap = [],
    visibleItems = [],
    initialized = false;

  $: visibleItems = items
    .slice(start, end)
    .map((data, i) => ({ index: i + start, data }));

  $: items, viewportHeight, render();

  const resize = () => {
    if (ELEMENT) {
      viewportHeight = ELEMENT.offsetHeight;
    }
  };

  onMount(() => {
    if (!Array.isArray(items)) {
      throw new Error("items must be an array");
    }
    itemRows = ROWS_CONTAINER.children;
    initialized = true;
    
    // Initialize viewport height
    resize();
    
    // Set up ResizeObserver for automatic resizing
    if (ELEMENT && typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver(() => {
        resize();
      });
      resizeObserver.observe(ELEMENT);
      
      return () => {
        resizeObserver.disconnect();
      };
    }
  });

  async function render() {
    if (!initialized) return;
    let height = 0;
    let i = 0;
    while (height < viewportHeight && i < items.length) {
      end = start + i + 1;
      await tick();
      height += heightMap[i] = itemRows[i] ? itemRows[i].offsetHeight : 0;
      i += 1;
    }
    const avg = Math.round(height / i);

    for (; i < items.length; i += 1) heightMap[i] = avg;

    refresh();
  }

  async function refresh() {
    const { scrollTop } = ELEMENT;

    let paddingTop = 0;
    let offset = 0;
    let i = 0;

    for (; i < items.length; i += 1) {
      if (!(i in heightMap)) break;

      offset += heightMap[i];
      if (offset > scrollTop) break;

      paddingTop = offset;
    }

    const newStart = i++;

    for (; i < items.length; i += 1) {
      if (offset > scrollTop + viewportHeight) break;
      offset += heightMap[i];
    }

    const newEnd = i;

    // if (newStart === start && newEnd === end) return;

    let paddingBottom = 0;
    for (; i < items.length; i += 1) paddingBottom += heightMap[i];

    top = paddingTop;
    bottom = paddingBottom;
    start = newStart;
    end = newEnd;
  }
</script>

<style>
  .vlist {
    overflow: auto;
    -webkit-overflow-scrolling: touch;
    position: relative;
    height: 100%;
    scroll-behavior: smooth;
  }
  
  .vlist::-webkit-scrollbar {
    width: 8px;
  }
  
  .vlist::-webkit-scrollbar-track {
    background: var(--muted, #f5f5f5);
  }
  
  .vlist::-webkit-scrollbar-thumb {
    background: var(--foreground, #000000);
    border-radius: 4px;
  }
  
  .vlist::-webkit-scrollbar-thumb:hover {
    background: var(--muted-foreground, #666666);
  }
</style>


<div
  bind:this={ELEMENT}
  class="vlist"
  on:scroll={() => window.requestAnimationFrame(() => refresh())}
  style="height:{height}"
  >
  <div
    bind:this={ROWS_CONTAINER}
    style="padding-top: {top}px; padding-bottom: {bottom}px;">
    {#each visibleItems as item (item.index)}
      <div class="row">
        <slot item={item.data} index={item.index} />
      </div>
    {/each}
  </div>
</div>
