-- Add SEO-friendly unique slugs to public.products with automatic generation on insert/update

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS slug text;

CREATE OR REPLACE FUNCTION public.slugify_pt(input_text text)
RETURNS text
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT trim(both '-' from regexp_replace(
    lower(
      translate(
        coalesce(input_text, ''),
        'ÁÀÂÃÄÅáàâãäåÉÈÊËéèêëÍÌÎÏíìîïÓÒÔÕÖóòôõöÚÙÛÜúùûüÇçÑñ',
        'AAAAAAaaaaaaEEEEeeeeIIIIiiiiOOOOOoooooUUUUuuuuCcNn'
      )
    ),
    '[^a-z0-9]+',
    '-',
    'g'
  ));
$$;

CREATE OR REPLACE FUNCTION public.ensure_unique_product_slug()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  base_slug text;
  candidate text;
  suffix integer := 2;
BEGIN
  IF NEW.slug IS NOT NULL AND btrim(NEW.slug) <> '' THEN
    base_slug := public.slugify_pt(NEW.slug);
  ELSE
    base_slug := public.slugify_pt(NEW.name);
  END IF;

  IF base_slug IS NULL OR base_slug = '' THEN
    base_slug := coalesce(NEW.id::text, gen_random_uuid()::text);
  END IF;

  candidate := base_slug;

  WHILE EXISTS (
    SELECT 1
    FROM public.products p
    WHERE p.slug = candidate
      AND (TG_OP = 'INSERT' OR p.id <> NEW.id)
  ) LOOP
    candidate := base_slug || '-' || suffix::text;
    suffix := suffix + 1;
  END LOOP;

  NEW.slug := candidate;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_products_ensure_slug ON public.products;
CREATE TRIGGER trg_products_ensure_slug
  BEFORE INSERT OR UPDATE OF name, slug ON public.products
  FOR EACH ROW
  WHEN (NEW.slug IS NULL OR btrim(NEW.slug) = '')
  EXECUTE FUNCTION public.ensure_unique_product_slug();

-- Backfill existing products deterministically
DO $$
DECLARE
  rec record;
  base_slug text;
  candidate text;
  suffix integer;
BEGIN
  FOR rec IN
    SELECT id, name
    FROM public.products
    WHERE slug IS NULL OR btrim(slug) = ''
    ORDER BY created_at ASC, id ASC
  LOOP
    base_slug := public.slugify_pt(rec.name);
    IF base_slug IS NULL OR base_slug = '' THEN
      base_slug := rec.id::text;
    END IF;

    candidate := base_slug;
    suffix := 2;

    WHILE EXISTS (
      SELECT 1 FROM public.products WHERE slug = candidate AND id <> rec.id
    ) LOOP
      candidate := base_slug || '-' || suffix::text;
      suffix := suffix + 1;
    END LOOP;

    UPDATE public.products SET slug = candidate WHERE id = rec.id;
  END LOOP;
END;
$$;

ALTER TABLE public.products
  ALTER COLUMN slug SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS products_slug_unique_idx
  ON public.products (slug);
