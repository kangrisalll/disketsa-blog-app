import React from "react";
import Link from "next/link";
import localFont from "next/font/local";

import { ImageComponent } from "../../Atoms/Image";
import Button from "../../Atoms/Button";
import { Heading } from "../../Atoms/Heading";

const georgia = localFont({ src: "../../../../../public/fonts/georgia.ttf" });

const LatestArticle = ({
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
    <div className="flex w-full items-start gap-4">
      <div className="relative w-[200px] h-[160px] shrink-0">
        <ImageComponent
          src={image}
          alt="Article thumbnail"
          fill
          className="object-cover rounded-md w-full h-full"
        />
      </div>
      <div className="flex flex-col justify-between h-[160px] md:h-[160px] flex-1 text-white text-sm overflow-hidden">
        <div>
          <Heading
            level={3}
            className={`${georgia.className} font-bold text-white text-base md:text-md leading-tight line-clamp-1`}
          >
            {title}
          </Heading>
          <span
            className={`${georgia.className} text-[#7D7D7D] text-sm mt-2 block`}
          >
            {tag}
          </span>
          <p className="text-white/70 text-xs md:text=[2px] leading-tight mt-2 line-clamp-3">
            {description}
          </p>
        </div>
        <Link href={`/artikel/${slug}`} className="self-start">
          <Button
            className={`${georgia.className} bg-[#f3e55f] text-black text-xs px-4 rounded-md`}
          >
            Baca Artikel
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default LatestArticle;
