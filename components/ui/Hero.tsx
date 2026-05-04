import Image from "next/image";
import { Button } from "./button";
import CenterModal from "@/components/ui/CenterModal"; // Import the new center modal

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-10 lg:py-20 mx-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              <span className="text-sm font-semibold text-blue-600 tracking-wide">
                We Help Business Grow
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Powering Your <br />
              <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Digital Success 
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We provide Digital Innovative Solutions That help Business to build their online presence, engage customers and achieve lasting growth.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Button 
                className="w-full sm:w-auto px-8 h-12 text-base cursor-pointer bg-linear-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
               Our services
              </Button>

              {/* Updated to CenterModal */}
              <CenterModal
                title="Product Demo"
                description="Experience how our platform accelerates growth."
                trigger={
                  <Button 
                    variant="outline" 
                    className="w-full sm:w-auto px-8 h-12 text-base rounded-xl cursor-pointer border-slate-200 hover:bg-slate-50"
                  >
                    Watch Demo
                  </Button>
                }
              >
                <div className="space-y-6">
                  <div className="aspect-video w-full rounded-2xl bg-slate-900 flex items-center justify-center overflow-hidden shadow-2xl">
                     <p className="text-white font-medium italic">Video Player Ready</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold">What's inside the demo?</h3>
                    <p className="text-slate-500 text-sm">
                      A 3-minute walkthrough of our dashboard, automation tools, and 
                      integration hub.
                    </p>
                  </div>
                </div>
              </CenterModal>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative w-full max-w-[600px] animate-in fade-in zoom-in duration-1000">
            <div className="relative z-10 animate-float">
               <Image 
                src="/hero-image.webp"
                alt="Digital Analysis Illustration"
                width={800}
                height={600}
                priority
                className="w-full h-auto "
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-400/20 blur-[120px] rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
