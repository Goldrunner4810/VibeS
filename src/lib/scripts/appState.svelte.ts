import FileOperations from '$lib/scripts/fileOperation.svelte';
import { join } from '@tauri-apps/api/path';

const fileOps = new FileOperations();

export const appState = $state({
  menu: true,
  edit: false,
  projectsRoot: '',
  selectedProject: 'testproject',
  selectedFile: '',
  text: '',
  files: {
    materials: [] as string[],
    quizzes: [] as string[],
    flashcards: [] as string[],
    pages: [] as string[]
  }
});

let selectedProjectPath = $derived(
  appState.projectsRoot && appState.selectedProject
    ? `${appState.projectsRoot}/${appState.selectedProject}`
    : ''
);

let selectedFilePath = $derived(
  selectedProjectPath && appState.selectedFile
    ? `${selectedProjectPath}/${appState.selectedFile}`
    : ''
);

export async function initializeAppState() {
  appState.projectsRoot = await fileOps.getProjectsDirectory();
  await loadProjectFiles();
  await loadSelectedFile();
}

export async function loadProjectFiles() {
  if (!selectedProjectPath) return;

  const categories = ['materials', 'quizzes', 'flashcards', 'pages'] as const;
  const results = await Promise.all(categories.map(async (category) => {
    const path = await join(selectedProjectPath, category);
    try {
      return await fileOps.listFiles(path);
    } catch (error) {
      console.error(`Error loading ${category}`, error);
      return [];
    }
  }));

  appState.files = {
    materials: results[0],
    quizzes: results[1],
    flashcards: results[2],
    pages: results[3]
  };
}

export async function selectFile(category: keyof typeof appState.files, file: string) {
  appState.selectedFile = await join(category, file);
  await loadSelectedFile();
}

export async function loadSelectedFile() {
  const path = selectedFilePath;
  if (!path) return;
  appState.text = await fileOps.loadFile(path);
}

export async function saveSelectedFile() {
  const path = selectedFilePath;
  if (!path) return;
  await fileOps.writeFile(path, appState.text);
}
