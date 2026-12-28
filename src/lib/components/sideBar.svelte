<script lang="ts">
    import { Book, CircleQuestionMark, PlayingCardsFan, CodeXml, Plus, Folder } from '@lucide/svelte';
    import { onMount } from 'svelte';
    import FileOperations from '$lib/scripts/fileOperation.svelte';
    const fileOps = new FileOperations();


    let path = "/Users/simon/Projects/studyapp/testproject/materials"
    let materialFiles: string[] = $state([]);

    onMount(() => {
      init();
    });

    async function init() {
      materialFiles = await fileOps.listFiles(path);
      console.log(await fileOps.listFiles(path));
    }
</script>
<main>
    <div class="list">
        <div class="item">
            <Book size="16"></Book>
            <p>Materials</p>
            <div class="spacer"></div>
            <button><Plus size="16"></Plus></button>
        </div>
        {#each materialFiles as file}
            <div class="item file">
                <p>{ file }</p>
            </div>
        {/each}
        <div class="item">
            <CircleQuestionMark size="16"></CircleQuestionMark>
            <p>Quizzes</p>
            <div class="spacer"></div>
            <button><Plus size="16"></Plus></button>
        </div>
        <div class="item">
            <PlayingCardsFan size="16"></PlayingCardsFan>
            <p>Flashcards</p>
            <div class="spacer"></div>
            <button><Plus size="16"></Plus></button>
        </div>
        <div class="item">
            <CodeXml size="16"></CodeXml>
            <p>Pages</p>
            <div class="spacer"></div>
            <button><Folder size="16"></Folder></button>
        </div>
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
        padding-left: 22px;
    }
    button {
        border: none;
        padding: 4px;
        color: var(--txt);
        border-radius: 5px;
        background: var(--th1);
        cursor: pointer;
    }
</style>
