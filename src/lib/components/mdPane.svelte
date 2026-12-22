<script lang="ts">
  import { open, BaseDirectory } from '@tauri-apps/plugin-fs';
  import { onMount } from 'svelte';

  var textContents = $state("");

  onMount(() => {
    console.log("MdPane mounted");
    openFile();
  });

  async function openFile() {
    console.log("abcd")
    const file = await open('/Users/simon/Projects/studyapp/test.md', {
      read: true,
      baseDir: BaseDirectory.AppData,
    });
    const stat = await file.stat();
    const buf = new Uint8Array(stat.size);
    await file.read(buf);
    textContents = new TextDecoder().decode(buf);
    console.log("abcd2")
    await file.close();
  }
</script>
<main>
    <p>{textContents}</p>
    <p>test?</p>
</main>
