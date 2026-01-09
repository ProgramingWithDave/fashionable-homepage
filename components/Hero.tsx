import Image from "next/image";
import BGImage from "@/public/src/background.png";
import HeroImage from "@/public/src/hero-image.jpg";
import { Button } from "./ui/button";

function Hero() {
  return (
    <section className="container max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 py-[42px] pr-[24px] border-b border-black relative">
      <Image
        src={BGImage}
        alt=""
        className="absolute top-0 right-0 opacity-40 z-0"
        fill
      />

      {/* right side */}
      <div className="bg-white px-6 py-6 md:pl-12 flex flex-col gap-3 md:gap-9 rounded-[24px] md:rounded-tl-none md:rounded-bl-none  border border-black/60 border-l-0 max-w-[364px] md:max-w-[350px] xl:max-w-[496px] z-10">
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold line-clamp-2 md:line-clamp-3">
            Transform your wardrobe with our collection{" "}
          </h1>
          <p className="text-[14px] text-black/70">
            Build or upgrade your cloths with our collection{" "}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Button className="bg-black text-white rounded-2xl max-w-fit">
            View collection
          </Button>
          <div className="flex gap-6">
            <div>
              <h1 className="font-semibold text-[24px]">
                100 <span>+</span>
              </h1>
              <p className="text-xs text-black/70">premium items</p>
            </div>
            <div>
              <h1 className="font-semibold text-[24px]">
                100 <span>+</span>
              </h1>
              <p className="text-xs text-black/70">Luxury items</p>
            </div>
          </div>
        </div>
      </div>

      {/* left side image */}
      <div className="relative w-[380px] md:w-[450px] xl:w-[598px] aspect-square order-first md:order-last z-10">
        <Image
          src={HeroImage.src}
          alt=""
          fill
          className="rounded-3xl object-contain"
        />
      </div>
    </section>
  );
}

export default Hero;
