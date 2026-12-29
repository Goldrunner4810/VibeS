```ts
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
```
```svelte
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
```
