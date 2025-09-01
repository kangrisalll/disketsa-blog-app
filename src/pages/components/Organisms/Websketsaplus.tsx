import React, { useEffect, useState } from "react";
import localFont from "next/font/local";
import LatestArticle from "../Molecules/LatestArticle";
import Button from "../Atoms/Button";
import { directus, readItems, Article } from "@/lib/directus";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });

const stripHtml = (html: string) => {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "");
};

const Websketsaplus = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 6;

  const fetchArticles = async () => {
    const data = await directus.request(
      readItems("articles", {
        limit,
        page,
        sort: ["-date_created"],
        filter: {
          status: { _eq: "published" },
          tags: {
            tags_id: {
              name: {
                _eq: "#Sketsa+",
              },
            },
          },
        },
        fields: [
          "id",
          "title",
          "slug",
          "body_wysiwyg",
          "view_count",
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
      })
    );

    if (data.length < limit) setHasMore(false);
    setArticles((prev) => [...prev, ...data]);
  };

  useEffect(() => {
    fetchArticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <main className="flex-1 px-4 py-8 md:px-20 min-h-[calc(100vh-200px)] flex flex-col">
      <h2
        className={`${georgia.className} text-[#f3e55f] text-2xl md:text-3xl font-medium text-center mb-10`}
      >
        #SKETSA+
      </h2>

      <div className="w-full max-w-7xl mx-auto px-2 md:px-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
        {articles.map((item) => (
          <LatestArticle
            key={item.id}
            title={item.title}
            tag={
              item.tags?.length
                ? item.tags.map((t) => `${t.tags_id.name}`).join(", ")
                : "#Sketsa+"
            }
            description={stripHtml(item.body_wysiwyg).slice(0, 100) + "..."}
            image="/image-article.png"
            slug={item.slug}
          />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-12 mb-10 px-4">
          <Button
            onClick={() => setPage((prev) => prev + 1)}
            className={`${georgia.className} bg-[#f3e55f] text-black font-bold px-12 py-3 rounded text-sm md:text-base`}
          >
            Artikel Lain
          </Button>
        </div>
      )}
    </main>
  );
};

export default Websketsaplus;
