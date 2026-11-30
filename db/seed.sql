-- SAMPLE packages. Same as src/lib/sample-data.ts. Replace with Melissa's real ones
-- (or let her change prices in the dashboard).

insert into packages (slug, name, summary, includes, starting_price, sort_order) values
  ('starter', 'Starter', 'The essentials to look like a real business.',
    array['Logo design (2 concepts, 2 revisions)', 'Colour palette', 'Business card design'],
    50000, 1),
  ('growth', 'Growth', 'A consistent brand across print and social.',
    array['Brand style guide', 'Social media profile kit', 'Flyer or letterhead design'],
    150000, 2),
  ('premium', 'Premium', 'A complete identity, ready for launch.',
    array['Full brand identity system', 'Packaging or signage design', 'Printed starter pack', 'Launch social content'],
    350000, 3)
on conflict (slug) do update set
  name = excluded.name,
  summary = excluded.summary,
  includes = excluded.includes,
  starting_price = excluded.starting_price,
  sort_order = excluded.sort_order,
  updated_at = now();
