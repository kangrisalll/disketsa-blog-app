import React from "react";
import Button from "../../Atoms/Button";
import localFont from "next/font/local";
import Link from "next/link";
import { ImageComponent } from "../../Atoms/Image";
import { Article } from "@/lib/directus";
import { stripHtml } from "@/lib/utils";

const georgia = localFont({ src: "../../../../../public/fonts/georgia.ttf" });

const FeaturedArticle = ({ article }: { article: Article | null }) => {
  return (
    <div className="relative w-full h-full rounded-md overflow-hidden">
      <ImageComponent
        src={`http://192.168.56.1:8055/assets/${article.featured_image}`}
        alt="Featured article"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
        <h3
          className={`${georgia.className} text-white text-2xl md:text-4xl mt-2`}
        >
          {article.title}
        </h3>
        <span className={`${georgia.className} text-[#7D7D7D] text-2xl`}>
          {article?.tags?.map((tag) => tag.tags_id.name).join(", ")}
        </span>
        <p className="text-white/80 mt-2 max-w-xl">
          {stripHtml(article?.body_wysiwyg.slice(0, 100))}
        </p>
        <Link href={`/artikel/${article.slug}`}>
          <Button className={`${georgia.className}`}>Baca Artikel</Button>
        </Link>
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        <span className="w-2 h-2 rounded-full bg-[#f3e55f]"></span>
        <span className="w-2 h-2 rounded-full bg-white"></span>
        <span className="w-2 h-2 rounded-full bg-white"></span>
        <span className="w-2 h-2 rounded-full bg-white"></span>
        <span className="w-2 h-2 rounded-full bg-white"></span>
      </div>
    </div>
  );
};

export default FeaturedArticle;
