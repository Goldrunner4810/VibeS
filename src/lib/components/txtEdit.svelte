<script lang="ts">
    let { txt = $bindable("") }: { txt: string } = $props();

</script>
<main>
    <textarea bind:value={txt}></textarea>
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
