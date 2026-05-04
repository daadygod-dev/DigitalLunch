import Image from "next/image";
import Hero from "@/components/ui/Hero";
import Services from "@/components/ui/Services";
import Projects from "@/components/ui/Projects";
import Team from "@/components/ui/Team";

export default function Home() {
  return (
    <div className="flex flex-col  justify-center bg-zinc-50 font-san">



      <Hero />
      <Services />

      <Projects  />
      <Team />



    </div>
  );
}
