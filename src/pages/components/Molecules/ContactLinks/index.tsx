import React from "react";
import ContactLink from "../../Atoms/ContactLink";

const ContactLinks = () => (
  <div className="font-[georgia] flex flex-row justify-end items-center h-full gap-1 md:gap-10 md:text-[13.5px]">
    <ContactLink href="mailto:halo.disketsa@gmail.com" className="md:w-[160px]">
      halo.disketsa@gmail.com
    </ContactLink>
    <ContactLink href="https://instagram.com/di.sketsa" className="md:w-[63px]">
      @di.sketsa
    </ContactLink>
    <ContactLink href="https://wa.me/6281934501948" className="md:w-[125px]">
      (+62) 819 3450 1948
    </ContactLink>
  </div>
);

export default ContactLinks;
