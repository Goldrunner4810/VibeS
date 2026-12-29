<script lang="ts">
  import '$lib/styles/theme.css';
  import ToggleButton from '$lib/components/toggleButton.svelte';
  import MdRender from '$lib/components/mdRender.svelte';
  import TextArea from '$lib/components/txtEdit.svelte';
  import SideBar from '$lib/components/sideBar.svelte';
  import SplitPane from '$lib/components/splitPane.svelte';
  import { appState, initializeAppState, saveSelectedFile } from '$lib/scripts/appState.svelte';
  import { makeProjectPath } from '$lib/scripts/launch.svelte';
  import { Menu, Bot, SquarePen, Share, Disc, ChevronDown } from '@lucide/svelte';
  import { onMount } from 'svelte';

  onMount(() => {
    makeProjectPath();
    initializeAppState();
  });

  const panes = $derived.by(() => {
    const list = [];
    if (appState.menu && appState.selectedProject != '') {
      list.push(sideBar);
    }

    if (appState.edit && appState.selectedFile != '') {
      list.push(txtArea);
    }

    if (appState.selectedFile != '') {
      list.push(mdArea);
    } else if (appState.selectedProject == '') {
      list.push(noProject);
    } else {
      list.push(empty);
    }

    return list;
  });

</script>

{#snippet mdArea()}
	<MdRender></MdRender>
{/snippet}
{#snippet txtArea()}
	<TextArea></TextArea>
{/snippet}
{#snippet noProject()}
    <div style="height: 100%; display: flex; justify-content: center; align-items: center;">
        <p>Open a Project</p>
    </div>
{/snippet}
{#snippet empty()}
    <div style="height: 100%; display: flex; justify-content: center; align-items: center;">
        <p>wow so empty ('' ° ⌂ ° )</p>
    </div>
{/snippet}
{#snippet sideBar()}
	<SideBar></SideBar>
{/snippet}

<main class="container">

    <nav>
        <ToggleButton icon={Menu} bind:pressed={appState.menu} label="Menu" />
        <ToggleButton icon={SquarePen} bind:pressed={appState.edit} label="Edit" />
        {#if appState.edit && appState.selectedFile != ''}
            <button onclick={saveSelectedFile}><Disc size="16"></Disc></button>
        {/if}
        <div class="projectselect">
            {#if appState.selectedProject == ''}
                <p>Open Project</p>
            {:else}
                <p>{ appState.selectedProject }</p>
            {/if}
            <ToggleButton icon={ChevronDown} label="Change Project" />
        </div>
        <div class="spacer"></div>
        <ToggleButton icon={Bot} label="MCP" />
        <ToggleButton icon={Share} label="Export" />
    </nav>
    <div class="splitpane">
        {#key panes}
            <SplitPane panes={panes}></SplitPane>
        {/key}
    </div>

</main>

<style>
    nav {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;

        background-color: var(--bg1);
        width: 100%;
        padding: 4px;
    }
    button {
        border: none;
        padding: 4px;
        color: var(--txt);
        border-radius: 5px;
        background: transparent;
        cursor: pointer;
    }
    .projectselect {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 1;

        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
    }
    .spacer {
        flex: 1;
    }
    .container {
        display: flex;
        flex-direction: column;
        height: 100dvh;
        overflow: hidden;
    }
    .splitpane {
        flex: 1;
        min-height: 0;
    }
</style>
