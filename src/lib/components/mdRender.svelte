<script lang="ts">
    import { marked } from 'marked';
    import DOMPurify from 'dompurify';
    import { appState } from '$lib/scripts/appState.svelte';

    let renderedMd: string = $derived(DOMPurify.sanitize(marked.parse(appState.text, { async: false })) as string);
</script>
<main>
    {@html renderedMd}
</main>
<style>
    main {
        margin: 5px;
    }
</style>
