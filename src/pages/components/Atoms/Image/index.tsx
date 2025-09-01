import Image from "next/image";

export function ImageComponent({
  src,
  alt,
  width,
  height,
  fill = false,
  className = "",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      {...(fill
        ? { fill: true }
        : { width: width ?? 100, height: height ?? 100 })}
      className={`object-cover ${className}`}
    />
  );
}
