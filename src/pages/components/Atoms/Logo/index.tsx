import Image from 'next/image';

export function Logo() {
  return (
    <div className="w-[32px] h-[32px] md:w-[64px] md:h-[64px] relative rounded-full overflow-hidden">
      <Image
        src="/disketsa_logo.svg"
        alt="Logo"
        fill
        className="object-contain"
        sizes="(max-width: 768px) 64px, 73px"
      />
    </div>
  );
}
