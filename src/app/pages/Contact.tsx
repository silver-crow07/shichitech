import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      value: "shichitech@gmail.com",
      description: "We respond within 24 hours",
      link: "mailto:shichitech@gmail.com",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      value: "Coming Soon",
      description: "Direct contact with the team",
      link: "#",
    },
    {
      icon: Phone,
      title: "Schedule a Call",
      value: "Book a Slot",
      description: "Direct conversation with founders",
      link: "#",
    },
  ];

  const offices = [
    {
      city: "Mumbai",
      address: "Mumbai, Maharashtra, India",
      country: "India",
      isHQ: true,
    },
  ];

  const faqs = [
    {
      question: "How do I get started with Shichi Tech?",
      answer: "Reach out through the form below or email us at shichitech@gmail.com. Tell us what you're working on and we'll set up a conversation with the team.",
    },
    {
      question: "What are your pricing models?",
      answer: "We offer flexible, project-based pricing tailored to your scope and budget. Early partners can take advantage of special pilot rates as we build long-term relationships.",
    },
    {
      question: "Are you taking on new projects?",
      answer: "Yes — we're actively onboarding new partners. Every project gets close, founder-level attention from day one.",
    },
    {
      question: "What is the typical project timeline?",
      answer: "Timelines depend on complexity, but we always aim for efficient delivery. We agree on scope and milestones together during the consultation phase.",
    },
  ];

  const services = [
    "AI Automation",
    "Website Development",
    "CRM Systems",
    "WhatsApp Automation",
    "Dashboard Systems",
    "Booking Systems",
    "Custom Development",
    "Consulting",
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(#00D9FF 1px, transparent 1px), linear-gradient(90deg, #00D9FF 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00D9FF] rounded-full blur-[120px] opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#071426] border border-[#00D9FF]/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#00D9FF]" />
              <span className="text-sm text-[#00D9FF]">Get in Touch</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Let's Build Something{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Together
              </span>
            </h1>

            <p className="text-xl text-[#94A3B8] mb-8 max-w-3xl mx-auto leading-relaxed">
              Have a project, business idea, or digital challenge? Tell us what you're working on
              and our team will get back to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <a
                    href={method.link}
                    className="block h-full"
                  >
                    <Card className="group bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] p-6 text-center h-full">
                      <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4">
                        <Icon className="w-8 h-8 text-[#00D9FF]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#00D9FF] transition-colors">
                        {method.title}
                      </h3>
                      <div className="text-lg text-[#F8FAFC] mb-2">{method.value}</div>
                      <p className="text-sm text-[#94A3B8]">{method.description}</p>
                    </Card>
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Main Contact Section */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-8">
                <h2 className="text-3xl font-bold text-[#F8FAFC] mb-2">Send us a Message</h2>
                <p className="text-[#94A3B8] mb-8">
                  Fill out the form and we'll get back to you within 24 hours
                </p>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-[#F8FAFC]">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        className="bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-[#F8FAFC]">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        className="bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#F8FAFC]">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      className="bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[#F8FAFC]">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-[#F8FAFC]">
                      Service Interested In
                    </Label>
                    <select
                      id="service"
                      className="w-full h-10 px-3 rounded-md bg-[#020617] border border-[#00D9FF]/20 text-[#F8FAFC] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20 outline-none"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-[#F8FAFC]">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      rows={6}
                      className="bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20 resize-none"
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 h-12 text-lg">
                    Send Message
                    <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Why Choose Us */}
              <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-8">
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-6">Why Work With Us?</h3>
                <div className="space-y-4">
                  {[
                    "Free initial consultation",
                    "Direct access to our founders",
                    "Transparent, project-based pricing",
                    "Responsive communication throughout your project",
                    "Practical solutions aligned with your business goals",
                    "Long-term partnership mindset",
                  ].map((item) => (
                    <div key={item} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00D9FF] flex-shrink-0 mt-0.5" />
                      <span className="text-[#94A3B8]">{item}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Booking CTA */}
              <Card className="bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20 p-8">
                <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4">
                  <Calendar className="w-6 h-6 text-[#00D9FF]" />
                </div>
                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">Book a Free Consultation</h3>
                <p className="text-[#94A3B8] mb-6">
                  Schedule a call with our founders to discuss your project and goals
                </p>
                <Button className="w-full bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-300">
                  <Calendar className="mr-2 w-5 h-5" />
                  Schedule Call
                </Button>
              </Card>

              {/* Business Hours */}
              <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20">
                    <Clock className="w-6 h-6 text-[#00D9FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC]">Business Hours</h3>
                </div>
                <div className="space-y-2 text-[#94A3B8]">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-[#F8FAFC]">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-[#F8FAFC]">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-[#F8FAFC]">Closed</span>
                  </div>
                  <div className="pt-2 border-t border-[#00D9FF]/10 text-sm">
                    <span className="text-[#00D9FF]">All times in IST</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Where We're{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Based
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8]">
              Serving clients from Mumbai, Maharashtra, India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 p-6 text-center h-full">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4">
                    <MapPin className="w-6 h-6 text-[#00D9FF]" />
                  </div>
                  {office.isHQ && (
                    <div className="inline-block px-3 py-1 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/20 text-xs text-[#00D9FF] mb-2">
                      Headquarters
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">{office.city}</h3>
                  <p className="text-[#94A3B8] mb-1">{office.address}</p>
                  <p className="text-[#94A3B8]">{office.country}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8]">
              Quick answers to common questions
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-[#071426]/50 backdrop-blur-sm border border-[#00D9FF]/20 rounded-xl px-6 data-[state=open]:border-[#00D9FF]"
                >
                  <AccordionTrigger className="text-left text-[#F8FAFC] hover:text-[#00D9FF] hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#94A3B8]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#020617]/50"></div>
                <div className="relative z-10 text-center">
                  <MapPin className="w-20 h-20 text-[#00D9FF] mx-auto mb-4" />
                  <p className="text-[#F8FAFC] text-lg">Interactive Map Coming Soon</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
