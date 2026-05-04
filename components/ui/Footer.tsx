import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "Contact", href: "/contact" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo & Description */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/digital-lunch.webp" alt="Logo" width={32} height={32} className="rounded-md" />
              <span className="font-bold text-xl tracking-tight">Digital Lunch</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Elevating digital experiences through innovative design and 
              cutting-edge development solutions.
            </p>
            <div className="flex space-x-4">
              {/* <Link href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Twitter size={20} /></Link>
              <Link href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin size={20} /></Link>
              <Link href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Instagram size={20} /></Link> */}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-500 hover:text-blue-600 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal/Support */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Support</h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-500 hover:text-blue-600 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-6">
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-sm text-slate-500">
                <MapPin size={18} className="text-blue-600 shrink-0" />
                <span>123 Digital Ave, Suite 100<br />Innovation City, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-500">
                <Phone size={18} className="text-blue-600 shrink-0" />
                <span>+1 (555) 000-0000</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-500">
                <Mail size={18} className="text-blue-600 shrink-0" />
                <span>hello@digitallunch.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © {new Date().getFullYear()} Digital Lunch. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs flex items-center">
            Made with <span className="text-red-500 mx-1">❤</span> by the Team
          </p>
        </div>
      </div>
    </footer>
  );
}
