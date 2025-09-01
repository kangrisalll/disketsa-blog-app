import React from "react";
import MobileFeaturedArticle from "../Molecules/MobileFeaturedArticle";
import MobileLatestArticle from "../Molecules/MobileLatestArticle";
import { Article } from "@/lib/directus";
import { stripHtml } from "@/lib/utils";
import localFont from "next/font/local";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });

const Mobilecontent = ({
  article,
  popularArticles,
}: {
  article: Article;
  popularArticles: Article[];
}) => {
  return (
    <div>
      <MobileFeaturedArticle article={article} />

      <div className="flex flex-col mt-10">
        <h2 className={`${georgia.className} text-white text-4xl text-center `}>
          Artikel Terbaru
        </h2>
      </div>

      <section className="py-10">
        <div className="flex gap-6 overflow-x-auto px-4 scroll-snap-x snap-mandatory">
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

export default Mobilecontent;
