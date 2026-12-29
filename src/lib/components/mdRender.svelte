<script lang="ts">
    import { Marked } from 'marked';
    import DOMPurify from 'dompurify';
    import { appState } from '$lib/scripts/appState.svelte';
    import { markedHighlight } from 'marked-highlight';
    import hljs from 'highlight.js';
    import 'highlight.js/styles/tokyo-night-dark.css';

    const marked = new Marked(
      markedHighlight({
        emptyLangClass: 'hljs',
        langPrefix: 'hljs language-',
        highlight(code, lang, info) {
          const language = hljs.getLanguage(lang) ? lang : 'plaintext';
          return hljs.highlight(code, { language }).value;
        }
      })
    );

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
