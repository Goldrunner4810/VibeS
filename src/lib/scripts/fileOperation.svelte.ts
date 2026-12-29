import { readTextFile, writeTextFile, readDir, mkdir, exists } from '@tauri-apps/plugin-fs';
import { homeDir, join } from '@tauri-apps/api/path';
import { message } from '@tauri-apps/plugin-dialog';

export default class FileOperations {

  async getProjectsDirectory(): Promise<string> {
      return await join(await homeDir(), 'vibesprojects');
  }

  async loadFile(path: string): Promise<string> {
    try {
      return await readTextFile(path);
    } catch (e) {
      await message(''+e, { title: 'Error loading File', kind: 'error' });
      return "";
    }
  }

  async checkIfExists(path: string): Promise<boolean> {
    return await exists(path);
  }

  async makeFolder(path: string) {
    try {
      await mkdir(path);
    } catch (e) {
      await message(''+e, { title: 'Error creating Directory', kind: 'error' });
    }
  }

  async writeFile(path: string, content: string) {
    try {
      return await writeTextFile(path, content);
    } catch (e) {
      await message(''+e, { title: 'Error writing File', kind: 'error' });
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
