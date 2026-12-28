<script lang="ts">
    import { appState } from '$lib/scripts/appState.svelte';
</script>
<main>
    <textarea bind:value={appState.text}></textarea>
</main>
<style>
    main {
        height: 100%;
        margin: 5px;
    }
    textarea {
        resize: none;
        background-color: var(--bg);
        width: 100%;
        height: 100%;
        font-family: monospace;
    }
</style>
