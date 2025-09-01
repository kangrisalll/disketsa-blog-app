import React, { useState, useEffect } from "react";
import Image from "next/image";
import Input from "../../Atoms/Input";
import { Search } from "lucide-react";
import Icon from "../../Atoms/Icon";
import localFont from "next/font/local";
import { fetchArticlesByTitle } from "@/lib/articles";

const georgia = localFont({ src: "../../../../../public/fonts/georgia.ttf" });

const SearchBar = () => {
  const [showResults, setShowResults] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.trim()) {
        fetchArticlesByTitle(query).then(setResults);
      } else {
        setResults([]);
      }
    }, 300); // debounce

    return () => clearTimeout(delayDebounce);
  }, [query]);

  return (
    <div className="relative w-full max-w-[900px] mx-auto md:mx-0">
      <Input
        placeholder="Cari artikel"
        onFocus={() => setShowResults(true)}
        onBlur={() => setTimeout(() => setShowResults(false), 200)}
        onChange={(e) => setQuery(e.target.value)}
        value={query}
      />
      <Icon
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#7d7d7d]"
        icon={<Search />}
      />

      {showResults && results.length > 0 && (
        <div className="absolute left-0 top-full w-full bg-white rounded-b-md shadow-md z-50 p-4 space-y-4 max-h-80 overflow-y-auto border-t border-gray-200">
          {results.map((item: any, index: number) => (
            <a
              key={index}
              href={`/artikel/${item.slug}`}
              className="flex gap-4 hover:bg-gray-100 p-2 rounded-md"
            >
              <div className="relative w-[120px] aspect-[16/9] rounded-md overflow-hidden">
                <Image
                  src="/image-article.png"
                  alt="Artikel"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3
                  className={`${georgia.className} text-black font-bold text-lg`}
                >
                  {item.title}
                </h3>
                {item.tags?.map((tag) => (
                  <span
                    key={tag.tags_id.id}
                    className="bg-yellow-300 text-black text-xs font-semibold px-2 py-1 rounded mb-4 mr-2"
                  >
                    {tag.tags_id.name}
                  </span>
                ))}
                <p className="text-[#4a4a4a] text-xs mt-1">
                  {new Date(item.date_created).toLocaleDateString("id-ID", {
                    year: "numeric",
                    month: "long",
                    day: "2-digit",
                  })}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
