<!-- AI Slop code but works so no touch!!! -->
<script lang="ts">
  import { untrack, type Snippet } from 'svelte';

  let { panes }: { panes: Snippet[] } = $props();

  const MIN = 15;       // minimum pane size in %
  const HANDLE = 5;     // handle width in px

  function defaults(n: number): number[] {
    if (n === 3) return [20, 50, 30];
    if (n === 2) return [20, 80];
    return Array(n).fill(100 / n);
  }

  // assumes the number of panes doesn't change after mounting
  let sizes = $state(untrack(() => defaults(panes.length)));
  let container: HTMLDivElement;
  let drag: { index: number; x: number; left: number; right: number } | null = null;

  function startResize(e: PointerEvent, index: number) {
    if (e.button !== 0) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag = { index, x: e.clientX, left: sizes[index], right: sizes[index + 1] };
  }

  function resize(e: PointerEvent) {
    if (!drag) return;
    const available = container.clientWidth - HANDLE * (panes.length - 1);
    const total = drag.left + drag.right;
    const wanted = drag.left + ((e.clientX - drag.x) / available) * 100;
    const left = Math.min(total - MIN, Math.max(MIN, wanted));

    sizes[drag.index] = left;
    sizes[drag.index + 1] = total - left;
  }

  function stopResize() {
    drag = null;
  }

  function reset() {
    sizes = defaults(panes.length);
  }
</script>

<div class="split" bind:this={container}>
  {#each panes as pane, i}
    {#if i > 0}
      <div
        class="handle"
        role="separator"
        aria-orientation="vertical"
        style:flex-basis="{HANDLE}px"
        onpointerdown={(e) => startResize(e, i - 1)}
        onpointermove={resize}
        onlostpointercapture={stopResize}
        ondblclick={reset}
      ></div>
    {/if}

    <div class="pane" style:flex-grow={sizes[i]}>
      {@render pane()}
    </div>
  {/each}
</div>

<style>
  .split {
    display: flex;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .pane {
    flex-basis: 0;
    flex-shrink: 1;
    min-width: 0;
    min-height: 0;
    overflow: auto;
    height: 100%;
  }

  .handle {
    flex-grow: 0;
    flex-shrink: 0;
    cursor: col-resize;
    background: var(--bg1);
    touch-action: none;
  }

  .handle:hover,
  .handle:active {
    background: var(--th2);
  }
</style>
