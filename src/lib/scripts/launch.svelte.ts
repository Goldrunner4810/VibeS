import FileOperations from '$lib/scripts/fileOperation.svelte';

let fileOps = new FileOperations();

export async function makeProjectPath() {
  const dir = await fileOps.getProjectsDirectory();
  if (await fileOps.checkIfExists(dir) == false) {
    fileOps.makeFolder(dir);
  }
}
