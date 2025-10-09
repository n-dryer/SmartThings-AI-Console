# Migration Guide

This guide helps developers migrate their local branches and update their workflow after the repository restructure.

## For Existing Contributors

If you have local branches or work-in-progress, follow these steps:

### 1. Update Your Main Branch

```bash
# Fetch the latest changes
git fetch origin

# Switch to main and pull
git checkout main
git pull origin main
```

### 2. Update Existing Branches

For branches that need to be updated with the new structure:

```bash
# Switch to your feature branch
git checkout your-feature-branch

# Rebase onto the updated main
git rebase main

# If you encounter conflicts with moved files:
# Git should handle most renames automatically, but you may need to:
# 1. Accept the new file locations
# 2. Update any import paths in your changes
```

### 3. Update Import Paths

After rebasing, check your changes for any import paths that need updating:

#### Config Imports
**Before:**
```typescript
import { config } from '../config';
```

**After:**
```typescript
import { config } from '../../config/config';
```

#### Source File Imports
Most relative imports within `src/` should continue to work without changes.

### 4. Verify Your Changes

```bash
# Clean build
rm -rf dist node_modules
npm install
npm run build

# Verify no errors
npm run dev
```

## Common Issues and Solutions

### Issue: Import not found for config

**Problem:** `Cannot find module '../config'`

**Solution:** Update to import from the config directory:
```typescript
import { config } from '../../config/config';
```

### Issue: Files not found in old locations

**Problem:** TypeScript errors about missing modules

**Solution:** All source files are now under `src/`. Update your imports to reflect this:
- `./components/` → still works (within src/)
- `./hooks/` → still works (within src/)
- `./config` → now `../config/config` (from services/)

### Issue: Build fails after merge

**Problem:** Vite can't find entry point

**Solution:** Ensure `index.html` points to `/src/index.tsx`:
```html
<script type="module" src="/src/index.tsx"></script>
```

## IDE/Editor Configuration

### VS Code

If you use VS Code, the TypeScript path mappings in `tsconfig.json` have been updated:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

This allows you to use `@/` as a shorthand for `src/`:
```typescript
import { Something } from '@/components/Something';
```

### WebStorm/IntelliJ

The IDE should automatically pick up the new structure. If you experience issues:
1. Right-click on `src/` → "Mark Directory as" → "Sources Root"
2. Invalidate caches and restart: File → Invalidate Caches → Restart

## Testing Your Migration

Run through this checklist to ensure everything works:

- [ ] `npm install` completes without errors
- [ ] `npm run build` completes successfully
- [ ] `npm run dev` starts the dev server
- [ ] Application loads in browser without console errors
- [ ] Your feature/changes work as expected
- [ ] No TypeScript errors in your IDE

## Environment Setup

Don't forget to update your environment variables:

```bash
# Copy the example file
cp .env.example .env.local

# Add your API keys
# GEMINI_API_KEY=your_key_here
# SMARTTHINGS_API_KEY=your_key_here
```

## Questions?

If you encounter issues not covered in this guide:

1. Check the [RESTRUCTURE_SUMMARY.md](./RESTRUCTURE_SUMMARY.md) for detailed changes
2. Review the updated [README.md](../README.md) for current project structure
3. Open an issue with details about your problem

## Quick Reference

| Old Location | New Location |
|-------------|--------------|
| `/App.tsx` | `/src/App.tsx` |
| `/index.tsx` | `/src/index.tsx` |
| `/components/` | `/src/components/` |
| `/hooks/` | `/src/hooks/` |
| `/services/` | `/src/services/` |
| `/utils/` | `/src/utils/` |
| `/data/` | `/src/data/` |
| `/config.ts` | `/config/config.ts` |
| `/types.ts` | `/src/types.ts` |
| `/schemas.ts` | `/src/schemas.ts` |
| `/constants.ts` | `/src/constants.ts` |
| `/issues/` | `/docs/archive/issues/` |
