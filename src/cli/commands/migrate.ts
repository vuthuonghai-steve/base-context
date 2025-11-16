/**
 * Migrate Command - Migrate documentation to a new version
 * 
 * This command handles version migrations for documentation structure
 */

import * as fs from 'fs';
import * as path from 'path';
import { MigrationTool } from '../../migration';

export interface MigrateOptions {
  from: string;
  to: string;
  verbose?: boolean;
  dryRun?: boolean;
  preserve?: boolean;
}

/**
 * Execute the migrate command
 */
export async function migrateCommand(options: MigrateOptions): Promise<void> {
  try {
    const basePath = process.cwd();
    const claudePath = path.join(basePath, '.claude');

    if (options.verbose) {
      console.log(`Migrating documentation in: ${basePath}`);
      console.log(`From version: ${options.from}`);
      console.log(`To version: ${options.to}`);
    }

    // Check if .claude directory exists
    if (!fs.existsSync(claudePath)) {
      console.error('❌ No .claude directory found in the current path');
      console.error('   Run "ai-docs-gen init" to generate documentation first');
      process.exit(1);
    }

    if (options.dryRun) {
      console.log('🔍 Dry run mode - no changes will be made\n');
    }

    if (options.preserve) {
      console.log('🔒 Preserve mode - custom modifications will be kept\n');
    }

    // Initialize migration tool
    const migrationTool = new MigrationTool();

    // Check if migration is available
    if (!migrationTool.hasMigration(options.from, options.to)) {
      console.error(`❌ No migration available from ${options.from} to ${options.to}`);
      console.log('\nAvailable migrations:');
      const migrations = migrationTool.getAvailableMigrations();
      if (migrations.length === 0) {
        console.log('  (none)');
      } else {
        migrations.forEach(m => {
          console.log(`  ${m.fromVersion} -> ${m.toVersion}: ${m.description}`);
        });
      }
      process.exit(1);
    }

    // Execute migration
    console.log('🔄 Starting migration...\n');
    const result = await migrationTool.migrate(basePath, options);

    // Display results
    if (result.success) {
      console.log('✅ Migration completed successfully!\n');
      
      if (result.backupPath) {
        console.log(`📦 Backup created at: ${result.backupPath}`);
      }

      if (result.filesModified.length > 0) {
        console.log(`\n📝 Modified ${result.filesModified.length} file(s):`);
        result.filesModified.forEach(file => console.log(`   - ${file}`));
      }

      if (result.filesAdded.length > 0) {
        console.log(`\n➕ Added ${result.filesAdded.length} file(s):`);
        result.filesAdded.forEach(file => console.log(`   - ${file}`));
      }

      if (result.filesRemoved.length > 0) {
        console.log(`\n➖ Removed ${result.filesRemoved.length} file(s):`);
        result.filesRemoved.forEach(file => console.log(`   - ${file}`));
      }

      if (options.dryRun) {
        console.log('\n💡 This was a dry run. Run without --dry-run to apply changes.');
      }

    } else {
      console.error('❌ Migration failed\n');
      
      if (result.errors.length > 0) {
        console.error('Errors:');
        result.errors.forEach(error => console.error(`  - ${error}`));
      }

      if (result.backupPath) {
        console.log(`\n📦 Backup preserved at: ${result.backupPath}`);
      }

      process.exit(1);
    }

  } catch (error) {
    if (error instanceof Error) {
      console.error('\n❌ Error during migration:', error.message);
      if (options.verbose) {
        console.error('\nStack trace:', error.stack);
      }
    }
    throw error;
  }
}
