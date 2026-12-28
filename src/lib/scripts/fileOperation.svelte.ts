import { readTextFile, writeTextFile, readDir } from '@tauri-apps/plugin-fs';
import { homeDir, join } from '@tauri-apps/api/path';

export default class FileOperations {

  async getProjectsDirectory(): Promise<string> {
      return await join(await homeDir(), 'vibesprojects');
  }

  async loadFile(path: string): Promise<string> {
    try {
      return await readTextFile(path);
    } catch (e) {
      console.error("Error Loading File", e)
      return "Error Loading File";
    }
  }

  async writeFile(path: string, content: string) {
    try {
      return await writeTextFile(path, content);
    } catch (e) {
      console.error("Error Loading File", e)
    }
  }
  async listFiles(path: string): Promise<string[]> {
    let result = await readDir(path);
    let files: string[] = [];
    for (const entry of result) {
      if (entry.isFile) {
        files.push(entry.name);
      }
    }
    return files;
  }
  async listFolders(path: string): Promise<string[]> {
    let result = await readDir(path);
    let files: string[] = [];
    for (const entry of result) {
      if (entry.isDirectory) {
        files.push(entry.name);
      }
    }
    return files;
  }
}
