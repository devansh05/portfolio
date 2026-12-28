import Image from "next/image";

type AvatarProps = Readonly<{
  src: string;
  alt: string;
}>;

export default function Avatar({ src, alt }: AvatarProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={400}
      height={400}
      loading="eager"
      unoptimized
      className="relative size-10 shrink-0 rounded-full object-cover
        transition-transform duration-300 ease-out
        hover:z-10 hover:scale-150
        motion-reduce:transition-none"
    />
  );
}
