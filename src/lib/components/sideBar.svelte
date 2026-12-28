<script lang="ts">
    import { Book, CircleQuestionMark, PlayingCardsFan, CodeXml, Plus, Folder, FileText } from '@lucide/svelte';
    import { appState, selectFile } from '$lib/scripts/appState.svelte';
</script>
<main>
    <div class="list">
        <div class="item">
            <Book size="16"></Book>
            <p>Materials</p>
            <div class="spacer"></div>
            <button class="add"><Plus size="16"></Plus></button>
        </div>
        {#each appState.files.materials as file}
            <button class="item file" class:selected={appState.selectedFile === `materials/${file}`} onclick={() => selectFile('materials', file)}>
                <FileText size="14"></FileText>
                <p>{ file }</p>
            </button>
        {/each}
        <div class="item">
            <CircleQuestionMark size="16"></CircleQuestionMark>
            <p>Quizzes</p>
            <div class="spacer"></div>
            <button class="add"><Plus size="16"></Plus></button>
        </div>
        {#each appState.files.quizzes as file}
            <button class="item file" class:selected={appState.selectedFile === `quizzes/${file}`} onclick={() => selectFile('quizzes', file)}>
                <FileText size="14"></FileText>
                <p>{ file }</p>
            </button>
        {/each}
        <div class="item">
            <PlayingCardsFan size="16"></PlayingCardsFan>
            <p>Flashcards</p>
            <div class="spacer"></div>
            <button class="add"><Plus size="16"></Plus></button>
        </div>
        {#each appState.files.flashcards as file}
            <button class="item file" class:selected={appState.selectedFile === `flashcards/${file}`} onclick={() => selectFile('flashcards', file)}>
                <FileText size="14"></FileText>
                <p>{ file }</p>
            </button>
        {/each}
        <div class="item">
            <CodeXml size="16"></CodeXml>
            <p>Pages</p>
            <div class="spacer"></div>
            <button class="add"><Folder size="16"></Folder></button>
        </div>
        {#each appState.files.pages as file}
            <button class="item file" class:selected={appState.selectedFile === `pages/${file}`} onclick={() => selectFile('pages', file)}>
                <FileText size="14"></FileText>
                <p>{ file }</p>
            </button>
        {/each}
    </div>
</main>
<style>
    main {
        padding: 5px;
    }
    .list {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
    .item {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 5px;
    }
    .spacer {
        flex: 1;
    }
    .file {
        justify-content: flex-start;
        gap: 8px;
        background: transparent;
        border-radius: 4px;
        color: #b7b7bd;
        cursor: pointer;
        font-size: 0.9em;
        min-width: 0;
        padding: 2px 10px 2px 10px;
        text-align: left;
        width: 100%;
    }
    .file p {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .file.selected {
        background: var(--bg1);
        color: var(--txt);
    }
    .file:hover {
        background: var(--th1);
        color: var(--txt);
    }
    .add {
        border: none;
        padding: 4px;
        color: var(--txt);
        border-radius: 5px;
        background: var(--th1);
        cursor: pointer;
    }
</style>
