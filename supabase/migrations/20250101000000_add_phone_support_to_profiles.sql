-- Migration: Add phone support to profiles table
-- This migration enables phone-only authentication by making email nullable and adding phone field

-- Make email field nullable to support phone-only users
ALTER TABLE profiles ALTER COLUMN email DROP NOT NULL;

-- Add phone field to store phone numbers for phone-only users
ALTER TABLE profiles ADD COLUMN phone TEXT;

-- Add index on phone field for efficient lookups
CREATE INDEX IF NOT EXISTS idx_profiles_phone ON profiles(phone);

-- Add constraint to ensure either email or phone is provided (but both can be null during creation)
-- Note: This is a soft constraint that can be enforced at the application level
-- ALTER TABLE profiles ADD CONSTRAINT check_email_or_phone CHECK (email IS NOT NULL OR phone IS NOT NULL);

-- Update existing profiles that might have null email to have a default value
-- This is optional and depends on your existing data
-- UPDATE profiles SET email = 'unknown@example.com' WHERE email IS NULL;

-- Add comment to document the change
COMMENT ON COLUMN profiles.phone IS 'Phone number for phone-only authentication users';
COMMENT ON COLUMN profiles.email IS 'Email address (nullable to support phone-only users)';
