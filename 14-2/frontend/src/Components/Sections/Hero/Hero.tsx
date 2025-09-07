import Image from "next/image";
import HeroContent from "./HeroContent";
import HeroButtons from "./HeroButtons";
import ScrollIndicator from "./ScrollIndicator";
import RainEffect from "@/Components/Common/Effects/RainEffect";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0">
        <div
          className="w-full h-full"
          style={{
            animation: "shipSway 8s ease-in-out infinite",
          }}
        >
          <Image
            src="/titanic_image.webp"
            alt="Titanic Ship"
            fill
            priority
            className="object-cover object-center"
            quality={85}
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 bg-slate-900/50 pointer-events-none" />

        <RainEffect
          dropCount={80}
          opacity="bg-slate-500/60"
          dropClassName="h-6"
        />
      </div>

      <div className="relative z-10 text-center text-white px-6 mt-20 max-w-6xl mx-auto">
        <HeroContent />
        <HeroButtons />
      </div>

      <ScrollIndicator />
    </section>
  );
};

export default Hero;
