import React from "react";
import Image from "next/image";
import Button from "../../Atoms/Button";
import localFont from "next/font/local";
import Link from "next/link";

const georgia = localFont({ src: "../../../../../public/fonts/georgia.ttf" });

const MobileLatestArticle = ({
  title,
  tag,
  description,
  slug,
  image,
}: {
  title: string;
  tag: string;
  description: string;
  slug: string;
  image: string;
}) => {
  return (
    <article className="flex w-full max-w-md mx-auto rounded-xl shadow-md p-4 gap-4">
      {/* Gambar kiri */}
      <div className="relative w-[120px] h-[100px] shrink-0">
        <Image
          src={image}
          alt="Article thumbnail"
          fill
          className="object-cover rounded-md w-full h-full"
        />
      </div>

      {/* Konten kanan */}
      <div
        className={`${georgia.className} flex flex-col justify-between flex-1 text-white text-xs max-h-[100px] overflow-hidden`}
      >
        <div className="overflow-hidden">
          <h3 className="text-sm font-bold mb-0.5 leading-tight line-clamp-1">
            {title}
          </h3>
          <span className="inline-block mb-0.5 text-[8px] text-[#7D7D7D]">
            {tag}
          </span>
          <p className="text-[9px] text-white/70 leading-tight line-clamp-3">
            {description}
          </p>
        </div>

        <Link href={`/artikel/${slug}`} className="mt-1 self-start">
          <Button className="bg-[#f3e55f] text-black text-[9px] px-2 py-0.5 rounded-md">
            Baca Artikel
          </Button>
        </Link>
      </div>
    </article>
  );
};

export default MobileLatestArticle;
