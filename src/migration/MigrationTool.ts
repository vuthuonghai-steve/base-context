/**
 * MigrationTool - Handle version migrations for documentation
 * 
 * Supports:
 * - Version-to-version migrations
 * - Backup creation before migration
 * - Dry-run mode to preview changes
 * - Preserve custom modifications
 */

import * as fs from 'fs';
import * as path from 'path';

export interface MigrationOptions {
  from: string;
  to: string;
  dryRun?: boolean;
  preserve?: boolean;
  verbose?: boolean;
}

export interface MigrationResult {
  success: boolean;
  filesModified: string[];
  filesAdded: string[];
  filesRemoved: string[];
  backupPath?: string;
  errors: string[];
}

export interface Migration {
  fromVersion: string;
  toVersion: string;
  description: string;
  migrate: (basePath: string, options: MigrationOptions) => Promise<MigrationResult>;
}

export class MigrationTool {
  private migrations: Map<string, Migration> = new Map();

  constructor() {
    this.registerMigrations();
  }

  /**
   * Register all available migrations
   */
  private registerMigrations(): void {
    // Example migration from 1.0.0 to 2.0.0
    this.registerMigration({
      fromVersion: '1.0.0',
      toVersion: '2.0.0',
      description: 'Update template structure and add new sections',
      migrate: async (basePath, options) => {
        const result: MigrationResult = {
          success: true,
          filesModified: [],
          filesAdded: [],
          filesRemoved: [],
          errors: []
        };

        // Example migration logic
        if (options.verbose) {
          console.log('  Migrating from 1.0.0 to 2.0.0...');
        }

        // This is a placeholder - actual migration logic would go here
        // For example:
        // - Update file formats
        // - Add new required files
        // - Remove deprecated files
        // - Update references

        return result;
      }
    });
  }

  /**
   * Register a migration
   */
  registerMigration(migration: Migration): void {
    const key = `${migration.fromVersion}->${migration.toVersion}`;
    this.migrations.set(key, migration);
  }

  /**
   * Execute migration from one version to another
   */
  async migrate(basePath: string, options: MigrationOptions): Promise<MigrationResult> {
    const { from, to, dryRun, preserve, verbose } = options;

    if (verbose) {
      console.log(`Migrating from version ${from} to ${to}...`);
    }

    // Find migration path
    const migrationPath = this.findMigrationPath(from, to);
    
    if (migrationPath.length === 0) {
      throw new Error(`No migration path found from ${from} to ${to}`);
    }

    if (verbose) {
      console.log(`Migration path: ${migrationPath.map(m => m.toVersion).join(' -> ')}`);
    }

    // Create backup unless in dry-run mode
    let backupPath: string | undefined;
    if (!dryRun) {
      backupPath = await this.createBackup(basePath);
      if (verbose) {
        console.log(`Backup created at: ${backupPath}`);
      }
    }

    // Execute migrations in sequence
    const aggregateResult: MigrationResult = {
      success: true,
      filesModified: [],
      filesAdded: [],
      filesRemoved: [],
      backupPath,
      errors: []
    };

    try {
      for (const migration of migrationPath) {
        if (verbose) {
          console.log(`\nApplying migration: ${migration.description}`);
        }

        const result = await migration.migrate(basePath, options);

        // Aggregate results
        aggregateResult.filesModified.push(...result.filesModified);
        aggregateResult.filesAdded.push(...result.filesAdded);
        aggregateResult.filesRemoved.push(...result.filesRemoved);
        aggregateResult.errors.push(...result.errors);

        if (!result.success) {
          aggregateResult.success = false;
          break;
        }
      }

      return aggregateResult;

    } catch (error) {
      aggregateResult.success = false;
      aggregateResult.errors.push(error instanceof Error ? error.message : String(error));
      
      // Restore from backup if migration failed
      if (backupPath && !dryRun) {
        if (verbose) {
          console.log('Migration failed, restoring from backup...');
        }
        await this.restoreBackup(backupPath, basePath);
      }

      return aggregateResult;
    }
  }

  /**
   * Find migration path from one version to another
   */
  private findMigrationPath(from: string, to: string): Migration[] {
    // For now, just try direct migration
    const key = `${from}->${to}`;
    const migration = this.migrations.get(key);

    if (migration) {
      return [migration];
    }

    // In a full implementation, this would find multi-step migration paths
    // For example: 1.0.0 -> 1.5.0 -> 2.0.0
    return [];
  }

  /**
   * Create backup of documentation directory
   */
  private async createBackup(basePath: string): Promise<string> {
    const claudePath = path.join(basePath, '.claude');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(basePath, `.claude.backup-${timestamp}`);

    // Copy directory recursively
    await this.copyDirectory(claudePath, backupPath);

    return backupPath;
  }

  /**
   * Restore from backup
   */
  private async restoreBackup(backupPath: string, basePath: string): Promise<void> {
    const claudePath = path.join(basePath, '.claude');

    // Remove current directory
    if (fs.existsSync(claudePath)) {
      fs.rmSync(claudePath, { recursive: true, force: true });
    }

    // Restore from backup
    await this.copyDirectory(backupPath, claudePath);
  }

  /**
   * Copy directory recursively
   */
  private async copyDirectory(src: string, dest: string): Promise<void> {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      if (entry.isDirectory()) {
        await this.copyDirectory(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }

  /**
   * Get list of available migrations
   */
  getAvailableMigrations(): Migration[] {
    return Array.from(this.migrations.values());
  }

  /**
   * Check if migration is available
   */
  hasMigration(from: string, to: string): boolean {
    return this.findMigrationPath(from, to).length > 0;
  }
}
