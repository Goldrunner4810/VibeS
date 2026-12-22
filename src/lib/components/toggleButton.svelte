<script lang="ts">
    import type { Component } from 'svelte';
    import '$lib/styles/theme.css';

    let {
      icon: Icon,
      pressed = $bindable(false),
      label
    }: {
      icon: Component;
      pressed?: boolean;
      label: string;
    } = $props();
</script>
<button
  type="button"
  class="toggle"
  aria-pressed={pressed}
  aria-label={label}
  title={label}
  onclick={() => (pressed = !pressed)}
>
  <Icon size={16}/>
</button>

<style>
  .toggle {
    display: inline-flex;
    border: none;
    padding: 4px;
    color: var(--txt);
    border-radius: 5px;
    background: transparent;
    cursor: pointer;

  }

  .toggle[aria-pressed='true'] {
    background: var(--th1);
  }
</style>
