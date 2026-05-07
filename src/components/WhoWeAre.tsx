import Image from "next/image";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative w-full">
      <Image
        src="/who-we-are.png"
        alt="Who We Are — M-Swastha team and mission"
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />
    </section>
  );
}
