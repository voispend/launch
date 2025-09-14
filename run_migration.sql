-- Add currency column to expenses table
ALTER TABLE expenses ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'USD';

-- Update existing expenses to have USD currency
UPDATE expenses SET currency = 'USD' WHERE currency IS NULL;

-- Make currency column NOT NULL
ALTER TABLE expenses ALTER COLUMN currency SET NOT NULL;
