import React from "react";
import MobileFeaturedArticle from "../Molecules/MobileFeaturedArticle";
import MobileLatestArticle from "../Molecules/MobileLatestArticle";
import { Article } from "@/lib/directus";
import { stripHtml } from "@/lib/utils";
import localFont from "next/font/local";
import Image from "next/image";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });

const MobileArticleDetail = ({
  article,
  popularArticles,
}: {
  article: Article;
  popularArticles: Article[];
}) => {
  return (
    <div>
      <section className="py-6">
        <div className="flex flex-col mb-6 px-6">
          <h2
            className={`${georgia.className} text-white text-3xl font-bold mb-6 text-center`}
          >
            {article.title}
          </h2>
          <div className="mb-2 flex gap-2 flex-wrap">
            {article.tags?.map((tag) => (
              <span
                key={tag.tags_id.id}
                className="bg-yellow-300 text-black text-xs font-semibold px-2 py-1 rounded mb-4"
              >
                {tag.tags_id.name}
              </span>
            ))}
            <p className="text-white text-sm font-medium ml-2">
              {new Date(article.date_created).toLocaleDateString("id-ID", {
                year: "numeric",
                month: "long",
                day: "2-digit",
              })}
            </p>
          </div>

          <div className="relative h-[250px] w-full overflow mb-6">
            <div className="absolute inset-0">
              <Image
                src="/image-article.png"
                alt="Budapest Parliament at night"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="text-white/80 whitespace-pre-line leading-relaxed">
            <div
              dangerouslySetInnerHTML={{ __html: article.body_wysiwyg }}
            ></div>
          </div>
        </div>
      </section>

      <div className="flex flex-col mt-10">
        <h2 className={`${georgia.className} text-white text-4xl text-center `}>
          Artikel Terbaru
        </h2>
      </div>

      <section className="py-10">
        <div className="flex gap-6 overflow-x-auto scroll-snap-x snap-mandatory">
          {popularArticles.map((item) => (
            <MobileLatestArticle
              key={item.id}
              title={item.title}
              tag="#Sketsaiklan"
              description={stripHtml(item.body_wysiwyg).slice(0, 100) + "..."}
              image="/image-article.png"
              slug={item.slug}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default MobileArticleDetail;
