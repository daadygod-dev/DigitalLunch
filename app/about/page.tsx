import { cn } from "@/lib/utils";
import CenterModal from "@/components/ui/CenterModal"; // Import your center modal
import { Button } from "@/components/ui/button"; // Import your custom button

export default function AboutPage() {
  return (
    <article className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header Section */}
        <header className="mb-16 text-center lg:text-left">
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            About <span className="text-blue-600">Digital Lunch</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium border-l-4 border-blue-600 pl-6 italic">
            "Some of the best ideas happen when people sit down to eat together and talk."
          </p>
        </header>

        {/* Body Content */}
        <div className="prose prose-slate lg:prose-xl space-y-10 text-slate-700 leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">Welcome to Our Table</h2>
            <p>
              Hello! We are so glad you are here. At Digital Lunch, we believe that the internet 
              should be a friendly place for everyone. We do not just build websites or run ads. 
              We help people like you grow their big ideas into something real. We call ourselves 
              "Digital Lunch" because some of the best ideas happen when people sit down to eat 
              together and talk. That is exactly how we treat our work. We listen, we share, 
              and we help you succeed.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">How We Started</h2>
            <p>
              Every story has a beginning. Ours started in a small room with just two people 
              and one big dream. We noticed that many business owners felt lost online. 
              They found the "digital world" too fast and too scary. They felt like they 
              were shouting into a dark room and no one was listening. We wanted to change that. 
              We wanted to build a company that felt like a friend. We spent many nights talking 
              about how to make things easier for people. We worked hard, learned a lot, 
              and slowly, more people joined us. Today, we are a full team, but we still have 
              that same small-room heart.
            </p>
          </section>

          <section className="bg-slate-50 p-8 rounded-2xl border border-slate-100 space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">What We Believe</h2>
            <p>
              We have a few simple rules that we follow every single day. First, we believe 
              that <strong>honesty is everything</strong>. If we think an idea will not work, we will tell you. 
              We want your business to grow, not just our bank account. Second, we believe in 
              <strong>keeping it simple</strong>. The world has enough complex things. Your website and your 
              marketing should be easy for your customers to use and understand. Third, we 
              believe that <strong>people come first</strong>. Behind every screen is a real person with a 
              real life. We never forget that.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">Who We Help</h2>
            <p>
              We work with all kinds of people. Some of our clients are just starting their 
              first business. They are excited but also a little bit nervous. Others have been 
              running their companies for years and just need a fresh start online. No matter 
              who you are, we treat your business like it is our own. We know that your business 
              is not just a job—it is your dream. We are here to protect that dream and help 
              it get bigger.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">Our Daily Work</h2>
            <p>
              What does a day at Digital Lunch look like? It starts with coffee and a lot of talking. 
              We look at what is happening in the world and how it affects our clients. We spend 
              hours making sure every button on a website works perfectly. We write words that 
              make people feel happy and excited to click. We look at data to see what is working 
              and what needs to be better. But mostly, we spend our time thinking about you. 
              We ask ourselves, "How can we make our clients' lives easier today?".
            </p>
          </section>

          <section className="bg-blue-600 text-white p-10 rounded-3xl space-y-4 shadow-xl">
            <h2 className="text-3xl font-bold">Why Choose Us?</h2>
            <p className="text-blue-50">
              You have many choices when it comes to digital help. So, why us? It is because we 
              actually care. We do not use "fancy" words just to sound smart. We speak clearly 
              because we want you to be part of the process. When you work with us, you are not 
              just a "number" in a list. You are part of the Digital Lunch family. We celebrate 
              your wins like they are our own.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">The Team Behind the Screens</h2>
            <p>
              We are a group of creators, thinkers, and builders. Some of us love to draw, 
              some love to code, and some love to organize. We come from different places 
              and have different hobbies, but we all love what we do. We are real people who 
              like pets, movies, and good food. When you call us, you will talk to a real person 
              who wants to help. We are not robots, and we do not act like them.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">Looking Forward</h2>
            <p>
              The future is bright, and we want to walk into it with you. The internet changes 
              every day, but our mission stays the same: to help you find your voice in a noisy 
              world. We are always learning new ways to help you grow. Whether it is a new kind 
              of social media or a better way to build a mobile app, we are on top of it. 
              We do the hard learning so you don't have to.
            </p>
          </section>

          <section className="pt-12 text-center">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Let’s Talk</h2>
            <p className="mb-8 max-w-xl mx-auto">
              You have read our story, and now we want to hear yours. What are you building? 
              What makes you excited to get up in the morning? We are ready to pull up a chair 
              and listen.
            </p>

            {/* Reusable Modal for the Contact Form */}
            <CenterModal
              title="Send a Message"
              description="Tell us about your project and we'll get back to you within 24 hours."
              trigger={
                <button className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all cursor-pointer">
                  Send us a Message
                </button>
              }
            >
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-slate-500">Name</label>
                    <input type="text" placeholder="John Doe" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-slate-500">Email</label>
                    <input type="email" placeholder="john@example.com" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Project Type</label>
                  <select className="w-full p-3 rounded-xl border border-slate-200 bg-white">
                    <option>Web Development</option>
                    <option>AI Solutions</option>
                    <option>Digital Marketing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Your Story</label>
                  <textarea rows={4} placeholder="Tell us what you're building..." className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-xl mt-2">
                  Send Message
                </Button>
              </form>
            </CenterModal>
          </section>
        </div>
      </div>
    </article>
  );
}
