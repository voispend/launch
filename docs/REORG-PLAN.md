# Voispend Mobile App Reorganization Plan

## Overview
Safe, non-breaking reorganization of the mobile app structure to improve maintainability and consistency.

## Current Issues Identified

### 1. TypeScript Compilation Error
- **Issue**: `TypeError: Cannot read property '__extends' of undefined`
- **Status**: Still present despite fixes
- **Impact**: App not loading properly

### 2. Assets Directory Issue
- **Issue**: Metro looking for assets in wrong location (`/Users/kvngajjar/Downloads/Voispend2/assets` instead of `apps/saypay-mobile/assets`)
- **Status**: Partially fixed with metro.config.js
- **Impact**: Asset loading errors

### 3. File Structure Issues
- **Issue**: Inconsistent organization, swap files present
- **Files to clean**: `.ScreenHeader.tsx.swp` ✅ REMOVED
- **Impact**: Clutter, potential confusion

### 4. ESLint Issues
- **Status**: 123 errors found
- **Main issues**: Unused imports, `any` types, require() imports
- **Impact**: Code quality issues

### 5. Dependency Issues
- **Unused dependencies**: @expo/config-plugins, @expo/metro-config, @expo/prebuild-config, expo-audio, expo-modules-autolinking, expo-video
- **Missing dependencies**: @eslint/js, expo-device
- **Missing peer dependencies**: expo-font, expo-application, expo-device
- **Impact**: Build and runtime issues

## Target Structure

```
apps/saypay-mobile/
├── app/                          # Expo Router screens (keep route names)
│   ├── _layout.tsx
│   ├── index.tsx                 # Home
│   ├── record.tsx
│   ├── reports.tsx
│   ├── expenses.tsx
│   ├── settings.tsx
│   └── settings/
│       ├── faq.tsx
│       └── privacy.tsx
├── src/
│   ├── features/                 # Feature modules (domain-first)
│   │   ├── expenses/
│   │   │   ├── components/       # feature-only UI
│   │   │   ├── hooks/
│   │   │   ├── utils/
│   │   │   └── index.ts
│   │   ├── record/
│   │   ├── reports/
│   │   └── settings/
│   ├── components/               # shared components
│   │   ├── AppHeader.tsx
│   │   ├── AppLayout.tsx
│   │   ├── ReceiptScanner.tsx
│   │   ├── ExpenseEditModal.tsx
│   │   ├── ExpenseFormFields.tsx
│   │   ├── ProfileEditModal.tsx
│   │   ├── CategorySelector.tsx
│   │   ├── ModeSelector.tsx
│   │   ├── VoiceRecorder.tsx
│   │   ├── SafeBoundary.tsx
│   │   └── ui/                   # design system primitives
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Chip.tsx
│   │       └── ProgressBar.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   ├── LanguageContext.tsx
│   │   ├── NavigationContext.tsx
│   │   ├── NotificationContext.tsx
│   │   ├── ThemeContext.tsx
│   │   ├── UserContext.tsx
│   │   └── UserPreferencesContext.tsx
│   ├── hooks/
│   │   ├── useExpenseEdit.ts
│   │   ├── useExpenseForm.ts
│   │   ├── useExpenses.ts
│   │   ├── useProfileForm.ts
│   │   └── useSupabase.ts
│   ├── services/
│   │   ├── NotificationService.ts
│   │   └── index.ts
│   ├── config/
│   │   ├── env.ts
│   │   ├── polyfills.ts
│   │   ├── sentry.ts
│   │   └── supabase.ts
│   ├── theme/
│   │   ├── tokens.ts
│   │   └── theme.ts              # move from styles/theme.ts
│   ├── types/
│   │   └── expense.ts
│   └── utils/
│       ├── expenseUtils.ts
│       ├── logger.ts
│       ├── openai.ts
│       ├── safeFetch.ts
│       └── storage.ts
├── assets/                       # unchanged
└── docs/
    └── UI.md                     # keep docs here
```

## Files to Remove (Safe Deletions)

### Swap/Backup Files
- `src/components/.ScreenHeader.tsx.swp` - Editor swap file

### Unused Files (to verify)
- TBD after dependency analysis

## Files to Move

### Theme Consolidation
- `src/styles/theme.ts` → `src/theme/theme.ts`

### Feature Organization
- Create feature modules for better organization
- Move feature-specific components to respective feature folders

## Safety Measures

1. **No Runtime Changes**: All moves are structural only
2. **Import Updates**: All imports will be updated automatically
3. **Validation**: Run checks after each batch
4. **Rollback**: Git branch allows easy rollback if needed

## Validation Commands

```bash
cd apps/saypay-mobile
npx tsc --noEmit
npx eslint .
npx depcheck
npx expo doctor
```

## Acceptance Criteria

- [ ] TypeScript: 0 errors
- [ ] ESLint: 0 errors (or documented warnings)
- [ ] expo doctor: clean
- [ ] All screens & flows function exactly as before
- [ ] No visual drift
- [ ] Report + move map complete and accurate
