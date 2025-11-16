/**
 * File System Writer - Writes generated files to disk
 */

import * as fs from 'fs/promises';
import * as path from 'path';
import { GeneratedContent, DocumentationStructure, WriteResult, WriteError, DirectoryNode } from '../../types';

export interface FileSystemWriter {
  writeFiles(basePath: string, content: GeneratedContent[]): Promise<WriteResult>;
  createDirectories(
    basePath: string,
    structure: DocumentationStructure
  ): Promise<void>;
}

export class DocumentationFileSystemWriter implements FileSystemWriter {
  /**
   * Create all directories in the structure
   */
  async createDirectories(
    basePath: string,
    structure: DocumentationStructure
  ): Promise<void> {
    try {
      // Create the base documentation directory
      const docPath = path.join(basePath, structure.rootPath);
      await this.ensureDirectory(docPath);

      // Create all directories recursively
      for (const directory of structure.directories) {
        await this.createDirectoryRecursive(basePath, directory);
      }
    } catch (error) {
      throw new Error(
        `Failed to create directory structure: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Write all generated content to files
   */
  async writeFiles(basePath: string, content: GeneratedContent[]): Promise<WriteResult> {
    const filesWritten: string[] = [];
    const errors: WriteError[] = [];

    for (const item of content) {
      try {
        const fullPath = path.join(basePath, item.filePath);
        
        // Check if file exists and ask for confirmation
        const exists = await this.fileExists(fullPath);
        if (exists) {
          // For now, we'll overwrite. In a real CLI, this would prompt the user
          // This can be enhanced with a confirmation callback
          console.warn(`Overwriting existing file: ${item.filePath}`);
        }

        // Ensure parent directory exists
        const dir = path.dirname(fullPath);
        await this.ensureDirectory(dir);

        // Check write permissions by attempting to access the directory
        try {
          await fs.access(dir, fs.constants.W_OK);
        } catch (error) {
          throw new Error(`No write permission for directory: ${dir}`);
        }

        // Write the file with UTF-8 encoding
        await fs.writeFile(fullPath, item.content, { encoding: 'utf-8' });
        filesWritten.push(item.filePath);
      } catch (error) {
        errors.push({
          file: item.filePath,
          error: error instanceof Error ? error : new Error(String(error))
        });
      }
    }

    return {
      success: errors.length === 0,
      filesWritten,
      errors
    };
  }

  /**
   * Recursively create a directory and its children
   */
  private async createDirectoryRecursive(
    basePath: string,
    directory: DirectoryNode
  ): Promise<void> {
    const fullPath = path.join(basePath, directory.path);
    await this.ensureDirectory(fullPath);

    // Create child directories
    for (const child of directory.children) {
      await this.createDirectoryRecursive(basePath, child);
    }
  }

  /**
   * Ensure a directory exists, creating it if necessary
   */
  private async ensureDirectory(dirPath: string): Promise<void> {
    try {
      await fs.access(dirPath);
    } catch {
      // Directory doesn't exist, create it
      await fs.mkdir(dirPath, { recursive: true });
    }
  }

  /**
   * Check if a file exists
   */
  private async fileExists(filePath: string): Promise<boolean> {
    try {
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }
}
