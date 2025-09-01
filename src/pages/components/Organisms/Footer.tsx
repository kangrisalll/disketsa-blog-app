import React from "react";
import LogoWithYear from "../Molecules/LogoWithYear";
import DividerLine from "../Atoms/DividerLine";
import ContactLinks from "../Molecules/ContactLinks";

const Footer = () => {
  return (
    <footer
      className="h-[45px] md:h-[96px] w-full bg-[#f3e55f] overflow-hidden text-[8px] 
    font-medium md:text-[13px] z-[999] md:px-[60px]"
    >
      <div className="w-full h-full flex items-center text-black justify-between">
        {/* Logo di kiri */}
        <LogoWithYear />

        {/* Divider fleksibel di tengah */}
        <div className="flex-1 px-5 hidden md:flex items-center">
          <DividerLine className="w-full" />
        </div>

        {/* Contact links tetap fix di kanan */}
        <ContactLinks />
      </div>
    </footer>
  );
};

export default Footer;
