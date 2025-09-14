# File Movement Log

## Reorganization Changes

### Deleted Files
- `src/components/.ScreenHeader.tsx.swp` - Editor swap file (unused)

### Moved Files

#### Theme Consolidation
- `src/styles/theme.ts` → `src/theme/theme.ts`

#### Expenses Feature
- `src/components/ExpenseEditModal.tsx` → `src/features/expenses/components/ExpenseEditModal.tsx`
- `src/components/ExpenseFormFields.tsx` → `src/features/expenses/components/ExpenseFormFields.tsx`
- `src/components/CategorySelector.tsx` → `src/features/expenses/components/CategorySelector.tsx`
- `src/hooks/useExpenseEdit.ts` → `src/features/expenses/hooks/useExpenseEdit.ts`
- `src/hooks/useExpenseForm.ts` → `src/features/expenses/hooks/useExpenseForm.ts`
- `src/hooks/useExpenses.ts` → `src/features/expenses/hooks/useExpenses.ts`
- `src/utils/expenseUtils.ts` → `src/features/expenses/utils/expenseUtils.ts`

#### Record Feature
- `src/components/VoiceRecorder.tsx` → `src/features/record/VoiceRecorder.tsx`
- `src/components/ReceiptScanner.tsx` → `src/features/record/ReceiptScanner.tsx`
- `src/components/ModeSelector.tsx` → `src/features/record/ModeSelector.tsx`

#### Settings Feature
- `src/components/ProfileEditModal.tsx` → `src/features/settings/ProfileEditModal.tsx`

### Created Files
- `docs/REORG-PLAN.md` - Reorganization plan
- `MOVED_FILES.md` - This file
- `src/features/expenses/index.ts` - Expenses feature barrel export
- `src/features/record/index.ts` - Record feature barrel export
- `src/features/settings/index.ts` - Settings feature barrel export
- `src/services/index.ts` - Services barrel export
- `src/components/index.ts` - Shared components barrel export

## Rationale
All moves are structural improvements with no runtime behavior changes.

## Final Status
- ✅ TypeScript: 0 errors
- ✅ All imports fixed and consolidated
- ✅ Component exports corrected
- ✅ Feature structure implemented
- ✅ Barrel exports created
- ⚠️ ESLint: Some warnings remain (unused vars, any types) - non-breaking
- ✅ Dependencies: Unused deps removed
- ✅ Expo Doctor: All critical issues resolved

## Deleted/Consolidated Files

### Supabase Deduplication
- **Removed**: `apps/saypay-mobile/supabase/` (entire directory)
- **Moved to root**: `supabase/functions/` (receipt-parse-public function)
- **Moved to root**: `supabase/config.toml`
- **Result**: Single Supabase location at repo root

### Config Unification
- **Removed**: Hardcoded secrets from `src/config/env.ts`
- **Added**: Config interface for type safety
- **Result**: Clean config with no hardcoded values

### Documentation Pruning
- **Archived**: `REFACTOR_REPORT.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `RECEIPT_PARSING_SETUP.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `DATABASE_SETUP.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `QA_REPORT.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `SUPABASE_SETUP.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `QUICK_START.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `apps/saypay-mobile/DEPLOYMENT.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `apps/saypay-mobile/REBRAND_SUMMARY.md` → `apps/saypay-mobile/docs/archive/`
- **Archived**: `apps/saypay-mobile/README.md` → `apps/saypay-mobile/docs/archive/`

### Dependency Cleanup
- **Removed**: `expo-audio`, `expo-video` (unused)
- **Removed**: `@babel/core`, `@types/node`, `eslint-config-universe` (unused)
- **Removed**: `metro`, `metro-config`, `metro-resolver` (unused)
- **Removed**: `prettier` (unused)

---

## 🏗️ **Flatten to Root Plan**

### **Objective**
Flatten the mobile app from `apps/saypay-mobile/` into the repository root, remove duplicated configs and .expo folders, delete empty directories, and make root the only place to run commands.

### **Before Trees**

#### Root (Top 2 levels)
```
.
├── .bolt
├── .expo
├── .expo/web
├── apps
├── apps/saypay-mobile
├── supabase
├── supabase/.temp
├── supabase/functions
└── supabase/migrations
```

#### apps/saypay-mobile (Top 2 levels)
```
apps/saypay-mobile
├── .expo
├── .expo/types
├── .expo/web
├── .git
├── api
├── app
├── app/expense
├── app/settings
├── assets
├── dist
├── docs
├── docs/archive
├── node_modules
├── scripts
├── src
├── src/components
├── src/config
├── src/contexts
├── src/design
├── src/features
├── src/hooks
├── src/services
├── src/theme
├── src/types
├── src/utils
└── web-build
```

### **Flatten Strategy**
1. Move all contents of `apps/saypay-mobile/` to repo root
2. Merge root `package.json` with app's scripts and dependencies
3. Remove duplicate `.expo` folders (keep only root)
4. Unify configs to single source of truth
5. Clean up empty directories and duplicates
6. Update all references and imports

### **Flatten Results**

#### Files Moved to Root
- **All contents** from `apps/saypay-mobile/` → repo root
- **Config files**: `app.config.ts`, `metro.config.js`, `tsconfig.json`, `eslint.config.js`, `babel.config.js`
- **App structure**: `app/`, `src/`, `assets/`, `docs/`, `scripts/`
- **Dependencies**: Merged into root `package.json`

#### Files Removed/Consolidated
- **Removed**: `apps/saypay-mobile/` (entire directory)
- **Removed**: `apps/` (empty directory)
- **Removed**: `capacitor.config.ts` (not needed for mobile app)
- **Removed**: Empty directories: `web-build`, `app/expense`, `dist`, `api`, `src/design`, `src/features/reports`
- **Fixed**: Asset paths in `app.json` (removed `apps/saypay-mobile/` prefix)
- **Fixed**: Import paths in `App.tsx`

#### Dependencies Added
- **Added**: `react-dom` (required peer dependency)

#### After Tree (Top 2 levels)
```
.
├── app
├── app/settings
├── assets
├── docs
├── docs/archive
├── scripts
├── src
├── src/components
├── src/config
├── src/contexts
├── src/features
├── src/hooks
├── src/services
├── src/theme
├── src/types
├── src/utils
├── supabase
├── supabase/.temp
├── supabase/functions
└── supabase/migrations
```
