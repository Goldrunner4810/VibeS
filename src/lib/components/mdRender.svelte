<script lang="ts">
    import { marked } from 'marked';

    let { txt }: { txt: string } = $props();
    let renderedMd: string = $derived(marked.parse(txt, { async: false }) as string);
</script>
<main>
    {@html renderedMd}
</main>
<style>
    main {
        margin: 5px;
    }
</style>
