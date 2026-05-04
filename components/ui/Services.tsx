import { MonitorCheck, AppWindow, TrendingUp, Smartphone } from "lucide-react";

const services = [
  {
    title: "Web Design",
    description: "Modern, responsive websites that represent your brand.",
    icon: <MonitorCheck className="w-12 h-12 text-blue-700" />,
  },
  {
    title: "Web Development",
    description: "Custom websites and web applications built to scale.",
    icon: <AppWindow className="w-12 h-12 text-blue-700" />,
  },
  {
    title: "SEO & Marketing",
    description: "Improve your visibility and reach more customers online.",
    icon: <TrendingUp className="w-12 h-12 text-blue-700" />,
  },
  {
    title: "Mobile Apps",
    description: "Build powerful mobile apps for Android and iOS.",
    icon: <Smartphone className="w-12 h-12 text-blue-700" />,
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white px-12">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h4 className="text-sm font-bold tracking-widest text-blue-700  mb-3">
            What We Do
          </h4>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Complete Digital Solutions
          </h2>
          <p className="text-slate-600  text-center leading-relaxed">
            We offer a wide range of services to help your business 
            succeed in the digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-6 p-4 rounded-xl bg-blue-50 group-hover:bg-blue-100 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
