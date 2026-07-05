DO $$ BEGIN
  CREATE TYPE public.project_category AS ENUM ('fullstack', 'backend', 'ai');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS category public.project_category NOT NULL DEFAULT 'fullstack';

UPDATE public.projects SET category = 'fullstack' WHERE category IS NULL;