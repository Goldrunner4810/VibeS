<script lang="ts">
  import '$lib/styles/theme.css';
  import { readTextFile } from '@tauri-apps/plugin-fs';
  import { onMount } from 'svelte';
  import { marked } from 'marked';

  let textContents: string = $state('');
  let renderedMd: string = $derived(marked.parse(textContents, { async: false }) as string);

  let container: HTMLElement;
  let split = $state(50);

  let {
    editmode = $bindable(false),
    path
  }: {
    editmode?:boolean;
    path:string;
  } = $props();

  function startResize(e: PointerEvent) {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function resize(e: PointerEvent) {
    if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
    const rect = container.getBoundingClientRect();
    const percent = ((e.clientX - rect.left) / rect.width) * 100;
    split = Math.min(80, Math.max(20, percent));
  }

  onMount(async () => {
    console.log('MdPane mounted');
    try {
      textContents = await readTextFile('/Users/simon/Projects/studyapp/test.md');
    } catch (e) {
      console.error(e);
      textContents = `Error: ${e}`;
    }
  });
</script>

<main bind:this={container}>
  {#if editmode}
      <textarea class="pane" style:flex-basis="calc({split}% - 3px)" bind:value={textContents}></textarea>
      <div
        class="handle"
        role="separator"
        aria-orientation="vertical"
        onpointerdown={startResize}
        onpointermove={resize}
        ondblclick={() => (split = 50)}
      ></div>
  {/if}
  <div class="pane preview">
    {@html renderedMd}
  </div>
</main>

<style>
  main {
    display: flex;
    width: 100%;
    height: 100vh;
  }

  .pane {
    min-width: 0;
    overflow: auto;
    padding: 12px;
  }

  textarea {
    flex-grow: 0;
    flex-shrink: 0;
    resize: none;
    background-color: var(--bg);
  }

  .preview {
    flex: 1;
    overflow: auto;
  }

  .handle {
    flex: 0 0 6px;
    cursor: col-resize;
    background-color: var(--bg1);
    touch-action: none;
  }

  .handle:hover,
  .handle:active {
    background-color: var(--th2);
  }
</style>
