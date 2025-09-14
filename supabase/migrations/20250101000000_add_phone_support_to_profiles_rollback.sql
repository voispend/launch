-- Rollback Migration: Remove phone support from profiles table
-- This migration undoes the phone authentication changes

-- Remove phone field
ALTER TABLE profiles DROP COLUMN IF EXISTS phone;

-- Remove phone index
DROP INDEX IF EXISTS idx_profiles_phone;

-- Make email field required again (only if you're sure all users have emails)
-- ALTER TABLE profiles ALTER COLUMN email SET NOT NULL;

-- Remove comments
COMMENT ON COLUMN profiles.email IS NULL;
