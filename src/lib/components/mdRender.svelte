<script lang="ts">
    import { Marked } from 'marked';
    import DOMPurify from 'dompurify';
    import { appState } from '$lib/scripts/appState.svelte';
    import { markedHighlight } from 'marked-highlight';
    import hljs from 'highlight.js';
    import 'highlight.js/styles/tokyo-night-dark.css';
    import '$lib/styles/markdown.css';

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
    <div class="md">
        {@html renderedMd}
    </div>
</main>
<style>
    main {
        padding-left: 10px;
        padding-right: 10px;
        width: 100%;
        display: flex;
        justify-content: center;
    }
</style>
