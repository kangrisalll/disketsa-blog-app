import React, { useEffect, useState } from "react";
import SearchBar from "../Molecules/SearchBar";
import Navigation from "../Molecules/Navigation";
import MobileMenu from "../Molecules/MobileMenu";
import Icon from "../Atoms/Icon";
import { Logo } from "../Atoms/Logo";
import { Menu } from "lucide-react";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [deviceType, setDeviceType] = useState<"mobile" | "tablet" | "desktop">(
    "desktop"
  );

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setDeviceType("mobile");
      } else if (width >= 768 && width <= 1024) {
        setDeviceType("tablet");
      } else {
        setDeviceType("desktop");
      }
    };

    handleResize(); // Set device saat pertama load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobileOrTablet = deviceType === "mobile" || deviceType === "tablet";

  return (
    <header className="bg-black px-6 py-6 md:px-20">
      {/* Mobile & Tablet Header */}
      {isMobileOrTablet && (
        <div className="flex justify-between items-center">
          {/* Logo versi mobile/tablet */}
          <div>
            <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
          </div>

          <button className="text-white" onClick={() => setIsOpen(!isOpen)}>
            <Icon className="w-8 h-8" icon={<Menu />} />
          </button>

          {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
        </div>
      )}

      {/* Desktop Header */}
      {deviceType === "desktop" && (
        <div className="flex flex-col md:flex-row items-center md:justify-between lg:gap-x-10 gap-y-6 md:gap-x-4">
          {/* Logo versi desktop */}
          <div className="flex justify-center md:justify-start w-full md:w-auto">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          {/* Search */}
          <div className="w-full md:flex-1">
            <SearchBar />
          </div>

          {/* Navigation */}
          <div className="w-full md:w-auto">
            <Navigation />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
