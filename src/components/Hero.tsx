import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative w-full">
      <Image
        src="/hero.png"
        alt="M-Swastha — Using technology to empower a mass market population with preventive healthcare and wellness"
        width={1920}
        height={1080}
        priority
        className="w-full h-auto object-cover"
      />
    </section>
  );
}
