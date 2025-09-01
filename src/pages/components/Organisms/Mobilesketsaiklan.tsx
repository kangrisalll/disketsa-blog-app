import { Article, directus, readItems } from "@/lib/directus";
import localFont from "next/font/local";
import { useState, useEffect } from "react";
import Button from "../Atoms/Button";
import MobileLatestArticle from "../Molecules/MobileLatestArticle";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });
const stripHtml = (html: string) => {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "");
};

const Mobilesketsaiklan = () => {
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
                _eq: "#Sketsaiklan",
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
    <main className="flex-1 px-4 py-8 md:px-6 min-h-[calc(100vh-200px)] flex flex-col">
      <h2
        className={`${georgia.className} text-[#f3e55f] text-2xl md:text-3xl font-medium text-center mb-10`}
      >
        #SKETSAIKLAN
      </h2>

      <div className="w-full mx-auto px-2 md:px-2 grid grid-cols-1 gap-x-6 gap-y-8">
        {articles.map((item) => (
          <MobileLatestArticle
            key={item.id}
            title={item.title}
            tag={
              item.tags?.length
                ? item.tags.map((t) => `${t.tags_id.name}`).join(", ")
                : "#Sketsaiklan"
            }
            description={stripHtml(item.body_wysiwyg).slice(0, 96) + "..."}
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

export default Mobilesketsaiklan;
