<script lang="ts">
    import { marked } from 'marked';
    import DOMPurify from 'dompurify';

    let { txt }: { txt: string } = $props();
    let renderedMd: string = $derived(DOMPurify.sanitize(marked.parse(txt, { async: false })) as string);
</script>
<main>
    {@html renderedMd}
</main>
<style>
    main {
        margin: 5px;
    }
</style>
