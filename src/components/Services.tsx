import Image from "next/image";

export default function Services() {
  return (
    <section id="services" className="relative w-full">
      <Image
        src="/services.png"
        alt="Our Services — M-Swastha healthcare solutions"
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />
    </section>
  );
}
