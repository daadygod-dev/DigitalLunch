import Image from "next/image";

const team = [
  {
    name: "Samuel NDAYISHIMIYE",
    role: "The Creative Coder",
    bio: "Samuel treats code like a puzzle. He has been building websites since he was twelve and makes the best coffee in the office.",
    image: "/team/samuel.jpg",
    links: { linkedin: "https://www.linkedin.com/in/samuel-ndayishimiye-36130b2ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", x: "https://x.com/Samuelyen222", mail: "mailto:samuelndayishimiye222@gmail.com" }
  },
  {
    name: "Samel UMUHOZA",
    role: "Software Developer & AI Enthusiast",
    bio: "Samel is passionate about creating innovative software solutions. He enjoys exploring the latest technologies and sharing his knowledge.",
    image: "/team/alituan.png",
    links: { linkedin: "https://www.linkedin.com/in/umuhoza-samuel?utm_source=share_via&utm_content=profile&utm_medium=member_android", x: "https://x.com/GoDaddy35729", mail: "mailto:famousalituan@gmail.com" }
  },
];

export default function Team() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Meet the TEAM</h2>
          <p className="text-slate-600 max-w-xl mx-auto leading-relaxed">
            Meet the passionate individuals behind Digital Lunch. We are a team of creative thinkers 
            and tech enthusiasts dedicated to delivering exceptional digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mx-auto max-w-4xl w-full">
          {team.map((member, index) => (
            <div key={index} className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm transition-all hover:shadow-xl">
              {/* Profile Image */}
              <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Info */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                  {member.role}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>

              {/* SVG Icon Bar (No Imports Needed) */}
              <div className="flex gap-5 pt-8 items-center">
                
                {/* LinkedIn SVG */}
                <a href={member.links.linkedin} className="text-slate-400 hover:text-[#0077b5] transition-colors" aria-label="LinkedIn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>

                {/* X (Twitter) SVG */}
                <a href={member.links.x} className="text-slate-400 hover:text-black transition-colors" aria-label="X">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>

                {/* Mail SVG */}
                <a href={member.links.mail} className="text-slate-400 hover:text-red-500 transition-colors" aria-label="Email">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </a>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
