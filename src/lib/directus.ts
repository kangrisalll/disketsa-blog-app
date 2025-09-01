import { createDirectus, rest, readItems } from "@directus/sdk";

export interface Tag {
  id: number;
  name: string;
}

export interface Article {
  id: number;
  status: string;
  user_created: string;
  date_created: string;
  user_updated: string | null;
  date_updated: string;
  deleted_at: string | null;
  title: string;
  slug: string;
  body: string;
  body_wysiwyg: string;
  featured_image: string | null;
  view_count: number;
  tags: Tag[];
}

interface Schema {
  articles: Article;
  tags: Tag;
}

const directus = createDirectus<Schema>("http://localhost:8055").with(rest());

export { directus, readItems };
