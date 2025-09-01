// src/components/Organisms/ArticleDetail.tsx
import React from "react";
import Image from "next/image";
import localFont from "next/font/local";
import { Article } from "@/lib/directus";
import LatestArticle from "../Molecules/LatestArticle";
import { stripHtml } from "@/lib/utils";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });

const ArticleDetail = ({
  article,
  popularArticles,
}: {
  article: Article;
  popularArticles: Article[];
}) => {
  return (
    <article className="text-white flex-1 px-4 py-8 md:px-20">
      <div className="mx-auto">
        {/* Bagian atas: tag, title, date */}
        <div className="flex flex-col mb-6">
          <div className="mb-2 flex gap-2 flex-wrap">
            {article.tags?.map((tag) => (
              <span
                key={tag.tags_id.id}
                className="bg-yellow-300 text-black text-xs font-semibold px-2 py-1 rounded mb-4"
              >
                {tag.tags_id.name}
              </span>
            ))}
          </div>

          <h2
            className={`${georgia.className} text-white text-3xl font-bold mb-4`}
          >
            {article.title}
          </h2>

          <p className="text-white text-sm font-medium">
            {new Date(article.date_created).toLocaleDateString("id-ID", {
              year: "numeric",
              month: "long",
              day: "2-digit",
            })}
          </p>
        </div>

        {/* Gambar + Artikel lainnya */}
        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-8">
          {/* Gambar + Body */}
          <div className="flex flex-col gap-8">
            {/* Gambar */}
            <div className="relative w-full h-[600px] rounded-xl overflow-hidden">
              <Image
                src="/image-article.png"
                alt="Featured article"
                fill
                className="object-cover"
              />
            </div>

            {/* Body artikel */}
            <div className="text-white/80 whitespace-pre-line leading-relaxed">
              <div
                dangerouslySetInnerHTML={{ __html: article.body_wysiwyg }}
              ></div>
            </div>
          </div>

          {/* Artikel Lainnya */}
          <div className="flex flex-col h-full">
            <h2
              className={`${georgia.className} text-white text-2xl font-bold mb-6`}
            >
              ARTIKEL LAINNYA
            </h2>
            <div className="space-y-6">
              {popularArticles.map((item) => (
                <LatestArticle
                  key={item.id}
                  title={item.title}
                  tag={
                    item.tags?.length
                      ? item.tags.map((t) => `${t.tags_id.name}`).join(", ")
                      : "#Sketsaiklan"
                  }
                  description={
                    stripHtml(item.body_wysiwyg).slice(0, 100) + "..."
                  }
                  image="/image-article.png"
                  slug={item.slug}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleDetail;
