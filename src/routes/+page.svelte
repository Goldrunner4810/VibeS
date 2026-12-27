<script lang="ts">
  import '$lib/styles/theme.css';
  import ToggleButton from '$lib/components/toggleButton.svelte';
  import MdRender from '$lib/components/mdRender.svelte';
  import TextArea from '$lib/components/txtEdit.svelte';
  import SplitPane from '$lib/components/splitPane.svelte';
  import { Menu, Bot, SquarePen, Share, Disc, ChevronDown } from '@lucide/svelte';

  let menu = $state(false);
  let edit = $state(false);
  let text = $state("testtext")
</script>

{#snippet mdArea()}
	<MdRender txt={text}></MdRender>
{/snippet}
{#snippet txtArea()}
	<TextArea bind:txt={text}></TextArea>
{/snippet}
{#snippet testArea()}
	<h1>Test</h1>
{/snippet}

<main class="container">

    <nav>
        <ToggleButton icon={Menu} bind:pressed={menu} label="Menu" />
        <ToggleButton icon={SquarePen} bind:pressed={edit} label="Edit" />
        {#if edit}
            <ToggleButton icon={Disc} label="Save" />
        {/if}
        <div class="projectselect">
            <p>Open Project</p>
            <ToggleButton icon={ChevronDown} label="Change Project" />
        </div>
        <ToggleButton icon={Bot} label="MCP" />
        <ToggleButton icon={Share} label="Export" />
    </nav>
    <div class="splitpane">
        <SplitPane panes={[testArea, txtArea, mdArea]}></SplitPane>
    </div>

</main>

<style>
    nav {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;

        background-color: var(--bg1);
        width: 100%;
        padding: 4px;
    }
    .projectselect {
        flex: 1;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 4px;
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
