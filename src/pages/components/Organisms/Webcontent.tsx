import React from "react";
import localFont from "next/font/local";
import FeaturedArticle from "../Molecules/FeaturedArticle";
import LatestArticle from "../Molecules/LatestArticle";
import { Article } from "@/lib/directus";
import { stripHtml } from "@/lib/utils";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });

const WebContent = ({
  article,
  popularArticles,
}: {
  article: Article;
  popularArticles: Article[];
}) => {
  return (
    <main className="flex-1 px-4 py-8 md:px-20">
      <div className="mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-4">
          <div className="flex flex-col h-full">
            <h2
              className={`${georgia.className} text-white text-2xl md:text-3xl font-medium mb-6`}
            >
              ARTIKEL PILIHAN
            </h2>
            <FeaturedArticle article={article} />
          </div>
          <div className="flex flex-col h-full">
            <h2
              className={`${georgia.className} text-white text-2xl md:text-3xl font-medium mb-6`}
            >
              ARTIKEL TERBARU
            </h2>
            <div className="space-y-4 h-full">
              {popularArticles.map((item) => (
                <LatestArticle
                  key={item.id}
                  title={item.title}
                  tag={item.tags?.map((tag) => tag.tags_id.name).join(", ")}
                  description={
                    stripHtml(item.body_wysiwyg).slice(0, 100) + "..."
                  }
                  image={`http://192.168.56.1:8055/assets/${item.featured_image}`}
                  slug={item.slug}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default WebContent;
