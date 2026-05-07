import Image from "next/image";

export default function EmpoweringHealth() {
  return (
    <section id="empowering-health" className="relative w-full">
      <Image
        src="/empowering-health.png"
        alt="Empowering Health, Transforming Lives"
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />
    </section>
  );
}
