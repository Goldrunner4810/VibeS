<script lang="ts">
  import '$lib/styles/theme.css';
  import ToggleButton from '$lib/components/toggleButton.svelte';
  import MdPane from '$lib/components/mdPane.svelte';
  import { Menu, Bot, SquarePen, Share } from '@lucide/svelte';

  let favorite = $state(false);
  let edit = $state(false);
</script>

<main class="container">
    <nav>
        <ToggleButton icon={Menu} bind:pressed={favorite} label="Favorite" />
        <ToggleButton icon={SquarePen} bind:pressed={edit} label="Favorite" />
        <p style="flex: 1; text-align: center;">Open Project</p>
        <ToggleButton icon={Bot} label="Favorite" />
        <ToggleButton icon={Share} label="Favorite" />

    </nav>
    <MdPane></MdPane>

</main>

<style>
    nav {
        display: flex;
        align-items: center;
        gap: 4px;

        background-color: var(--bg1);
        width: 100%;
        padding: 4px;
    }
</style>
