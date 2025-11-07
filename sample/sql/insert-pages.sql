INSERT INTO pages (slug, title, components)
VALUES (
  'home',
  'Home',
  '[
    {
      "type": "hero",
      "props": {
        "title": "Welcome to our site",
        "subtitle": "Built with Next.js and Drizzle ORM"
      }
    },
    {
      "type": "text",
      "props": {
        "content": "This page is dynamically rendered from the database using JSON components."
      }
    },
    {
      "type": "image",
      "props": {
        "src": "https://picsum.photos/1200/400",
        "alt": "Sample image from Picsum"
      }
    }
  ]'::jsonb
)
ON CONFLICT (slug) DO UPDATE
SET
  title = EXCLUDED.title,
  components = EXCLUDED.components;
