import React from "react";
import localFont from "next/font/local";

const georgia = localFont({ src: "../../../../public/fonts/georgia.ttf" });

const EmptyContent = ({ title }: { title: string }) => {
  return (
    <main className="flex-1 px-4 py-8 md:px-20 min-h-[calc(100vh-200px)] flex flex-col">
      {/* Judul di bawah header */}
      <h2
        className={`${georgia.className} text-[#f3e55f] text-3xl md:text-4xl font-bold mb-6 text-center`}
      >
        {title}
      </h2>

      {/* Pesan tengah layar */}
      <div className="flex-1 flex items-center justify-center">
        <p className="text-white text-base md:text-lg text-center">
          Belum ada artikel di segment ini
        </p>
      </div>
    </main>
  );
};

export default EmptyContent;
