import React from "react";
import { ImageComponent } from "../../Atoms/Image";

const LogoWithYear = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="md:w-[170px] flex flex-row justify-start items-center h-full gap-2">
      <p className="md:w-[50px]">© {currentYear}</p>
      <div className="md:w-[120px] h-full flex items-center">
        <ImageComponent
          src="/disketsa_footer.svg"
          alt="Disketsa Logo"
          width={120}
          height={25}
          className="w-[75px] h-[18px] md:w-[120px] md:h-[25px] mb-[5px] md:mb-2"
        />
      </div>
    </div>
  );
};

export default LogoWithYear;
