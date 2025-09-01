import Link from "next/link";

const Navigation = () => {
  return (
    <nav className="flex flex-wrap justify-center md:justify-start gap-x-4 hd:gap-x-[92px] lg:gap-x-4  gap-y-2 mt-2 md:mt-0">
      <Link
        href="/sketsaiklan"
        className="text-white text-[10px] sm:text-xs md:text-[12px] lg:text-base font-medium hover:underline"
      >
        #Sketsaiklan
      </Link>
      <Link
        href="/sketsaplus"
        className="text-white text-[10px] sm:text-xs md:text-[12px] lg:text-base font-medium hover:underline"
      >
        #Sketsa+
      </Link>
      <Link
        href="/experimentalis"
        className="text-white text-[10px] sm:text-xs md:text-[12px] lg:text-base font-medium hover:underline"
      >
        #EXPERIMENTALIS
      </Link>
      <Link
        href="/"
        className="text-white text-[10px] sm:text-xs md:text-[12px] lg:text-base font-medium hover:underline"
      >
        Disketsa
      </Link>
    </nav>
  );
};

export default Navigation;
