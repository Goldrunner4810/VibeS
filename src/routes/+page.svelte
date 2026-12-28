<script lang="ts">
  import '$lib/styles/theme.css';
  import ToggleButton from '$lib/components/toggleButton.svelte';
  import MdRender from '$lib/components/mdRender.svelte';
  import TextArea from '$lib/components/txtEdit.svelte';
  import SideBar from '$lib/components/sideBar.svelte';
  import SplitPane from '$lib/components/splitPane.svelte';
  import FileOperations from '$lib/scripts/fileOperation.svelte';
  import { Menu, Bot, SquarePen, Share, Disc, ChevronDown } from '@lucide/svelte';
  import { onMount } from 'svelte';

  let menu = $state(true);
  let edit = $state(false);
  let text = $state("Something Has gone Horribly wrong.");
  let path = "/Users/simon/Projects/studyapp/testproject/materials/test.md"
  const fileOps = new FileOperations();

  onMount(() => {
    init();
  });

  async function init() {
    text = await fileOps.loadFile(path);
  }
  async function save() {
    await fileOps.writeFile(path, text);
  }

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
{#snippet sideBar()}
	<SideBar></SideBar>
{/snippet}

<main class="container">

    <nav>
        <ToggleButton icon={Menu} bind:pressed={menu} label="Menu" />
        <ToggleButton icon={SquarePen} bind:pressed={edit} label="Edit" />
        {#if edit}
            <button onclick={save}><Disc size="16"></Disc></button>
        {/if}
        <div class="projectselect">
            <p>Open Project</p>
            <ToggleButton icon={ChevronDown} label="Change Project" />
        </div>
        <div class="spacer"></div>
        <ToggleButton icon={Bot} label="MCP" />
        <ToggleButton icon={Share} label="Export" />
    </nav>
    <div class="splitpane">
        {#key `${menu}-${edit}`}
            <SplitPane panes={[
                ...(menu ? [sideBar] : []),
                ...(edit ? [txtArea] : []),
                mdArea
            ]}></SplitPane>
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
