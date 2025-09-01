import React from "react";
import Image from "next/image";
import Button from "../../Atoms/Button";
import localFont from "next/font/local";
import { Article } from "@/lib/directus";
import Link from "next/link";
import { stripHtml } from "@/lib/utils";

const georgia = localFont({ src: "../../../../../public/fonts/georgia.ttf" });

const MobileFeaturedArticle = ({ article }: { article: Article | null }) => {
  return (
    <section className="py-6">
      <h1 className="text-4xl font-serif text-center mb-4">Artikel Pilihan</h1>
      <div className="relative h-[500px] w-full">
        <div className="absolute inset-0">
          <Image
            src="/image-article.png"
            alt="Budapest Parliament at night"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
          <h2 className="text-4xl font-bold mb-2">{article.title}</h2>
          <p className="text-[#7d7d7d] text-lg mb-4">{article.tag}</p>
          <p className="mb-6">
            {stripHtml(article?.body_wysiwyg.slice(0, 100))}
          </p>
          <Link href={`/artikel/${article.slug}`}>
            <Button className={`${georgia.className}`}>Baca Artikel</Button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-4">
        <div className="w-4 h-4 rounded-full bg-[#f3e55f]"></div>
        <div className="w-4 h-4 rounded-full bg-[#d9d9d9]"></div>
        <div className="w-4 h-4 rounded-full bg-[#d9d9d9]"></div>
        <div className="w-4 h-4 rounded-full bg-[#d9d9d9]"></div>
        <div className="w-4 h-4 rounded-full bg-[#d9d9d9]"></div>
      </div>
    </section>
  );
};

export default MobileFeaturedArticle;
