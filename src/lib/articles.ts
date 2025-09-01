import { readItems } from "@directus/sdk";
import { directus } from "@/lib/directus";

export const fetchArticlesByTitle = async (query: string) => {
  const response = await directus.request(
    readItems("articles", {
      filter: {
        title: {
          _contains: query,
        },
      },
      fields: [
        "title",
        "slug",
        "date_created",
        "tags.tags_id.id",
        "tags.tags_id.name",
      ],
      deep: {
        tags: {
          _fields: ["tags_id"],
          tags_id: {
            _fields: ["id", "name"],
          },
        },
      },
      sort: ["-date_created"],
      limit: 10,
    })
  );
  return response;
};
