import React, { useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const MobileMenu = ({ onClose }) => {
  // Lock scroll saat menu terbuka
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md text-white overflow-hidden">
      {/* Background image with spacing */}
      <div className="absolute top-10 bottom-10 left-0 right-0 -z-10">
        <Image
          src="/disketsa-logo-background (2).svg"
          alt="Background"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-6 top-6 z-10 text-white"
        aria-label="Close"
      >
        <X className="h-8 w-8" />
      </button>

      {/* Main content */}
      <div className="z-10 flex flex-col items-center justify-center space-y-4 px-6 py-12 text-center">
        <Link href="/sketsaiklan">
          <h1 className="text-2xl sm:text-3xl font-bold">#Sketsalklan</h1>
        </Link>
        <Link href="/sketsaplus">
          <h2 className="text-3xl sm:text-4xl font-bold">#Sketa+</h2>
        </Link>
        <Link href="/experimentalis">
          <h3 className="text-4xl sm:text-5xl font-bold">#EXPERIMENTALIS</h3>
        </Link>
        <Link href="/">
          <h4 className="mt-4 text-3xl sm:text-4xl font-medium">Disketsa</h4>
        </Link>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 z-10 flex flex-wrap justify-center gap-4 px-6 text-[10px] sm:text-xs md:text-sm text-center">
        <span>@di.sketsa</span>
        <span>admin@disketsa.id</span>
        <span>(+62) 819-3450-1948</span>
      </div>
    </div>
  );
};

export default MobileMenu;
