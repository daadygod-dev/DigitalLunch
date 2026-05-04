import Image from "next/image";
import Navbar from "@/components/ui/NavBar";
import Hero from "@/components/ui/Hero";
import Services from "@/components/ui/Services";
import Projects from "@/components/ui/Projects";

export default function Home() {
  return (
    <div className="flex flex-col  justify-center bg-zinc-50 font-san">
      <Navbar />


      <Hero />
      <Services />

      <Projects  />



    </div>
  );
}
