-- Add currency column to expenses table
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'EUR';

-- Update existing expenses to have EUR currency
UPDATE expenses SET currency = 'EUR' WHERE currency IS NULL;

-- Make currency column NOT NULL
ALTER TABLE expenses ALTER COLUMN currency SET NOT NULL;
