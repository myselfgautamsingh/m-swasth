import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative w-full">
      <Image
        src="/about.png"
        alt="About M-Swastha — Empowering health through technology"
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />
    </section>
  );
}
