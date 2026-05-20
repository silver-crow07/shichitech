import { Link } from "react-router";
import { Sparkles, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    "AI Automation",
    "Website Development",
    "CRM Systems",
    "WhatsApp Automation",
    "Dashboard Systems",
    "Booking Systems",
  ];

  const company = [
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="relative bg-[#020617] border-t border-[#00D9FF]/10">
      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-[#00D9FF]/30 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src="/images/log.png"
                  alt="Shichi Tech Logo"
                  className="h-10 w-auto object-contain relative z-10 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Shichi Tech
              </span>
            </Link>
            <p className="text-[#94A3B8] leading-relaxed">
              Building smarter systems that scale businesses through AI automation and cutting-edge technology.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-2 rounded-lg bg-[#071426] text-[#94A3B8] hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#F8FAFC] font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-[#94A3B8] hover:text-[#00D9FF] transition-colors duration-200 inline-block"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[#F8FAFC] font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-[#94A3B8] hover:text-[#00D9FF] transition-colors duration-200 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[#F8FAFC] font-semibold mb-6">Stay Updated</h3>
            <p className="text-[#94A3B8] mb-4">
              Subscribe to our newsletter for the latest insights.
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-[#071426] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20"
              />
              <Button className="w-full bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-300">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-[#00D9FF]/10 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3 text-[#94A3B8]">
              <div className="p-2 rounded-lg bg-[#071426] text-[#00D9FF]">
                <Mail className="w-5 h-5" />
              </div>
              <span>shichitech@gmail.com</span>
            </div>
            <div className="flex items-center space-x-3 text-[#94A3B8]">
              <div className="p-2 rounded-lg bg-[#071426] text-[#00D9FF]">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span>+91 9960277851</span>
                <span>+91 9137502242</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-[#94A3B8]">
              <div className="p-2 rounded-lg bg-[#071426] text-[#00D9FF]">
                <MapPin className="w-5 h-5" />
              </div>
              <span>Thane, Maharashtra, India</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#00D9FF]/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[#94A3B8] text-sm">
            © {currentYear} Shichi Tech. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-[#94A3B8] hover:text-[#00D9FF] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#94A3B8] hover:text-[#00D9FF] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
