import Image from "next/image";

export default function BrandWordmark({ className }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/bros-sell-stacked-chrome.webp"
      alt="BROS SELL™"
      width={440}
      height={220}
      unoptimized
    />
  );
}
