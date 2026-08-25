import { Link } from "react-router";
import { motion } from "motion/react";
import {
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  ArrowRight,
  Sparkles,
  Code,
  ShoppingCart,
  Heart,
  Building,
  GraduationCap,
  Home,
  CheckCircle2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function CaseStudies() {
  const featuredCase = {
    client: "Be Our First Success Story",
    industry: "Any Industry",
    description: "We're just getting started, and we want to build our reputation on successful early partnerships. This could be your company.",
    challenge: "We're onboarding a limited number of early partners who want to modernize operations with automation and technology — at special pilot pricing.",
    solution: "Our founders work directly with you to scope, design, and deliver a solution tailored to your business needs.",
    results: [
      { metric: "Pilot", label: "Partner Pricing" },
      { metric: "Direct", label: "Founder Access" },
      { metric: "Custom", label: "Scope & Timeline" },
      { metric: "Long-Term", label: "Partnership Focus" },
    ],
    features: [
      "Custom solution architecture",
      "Direct access to founders",
      "Flexible timeline and scope",
      "Dedicated implementation team",
      "Long-term partnership mindset",
    ],
    icon: ShoppingCart,
  };

  const caseStudies = [
    {
      client: "Early Adopter Opportunity",
      industry: "E-commerce & Retail",
      icon: ShoppingCart,
      description: "Launch your automation journey with our founders. Special pilot pricing for our first partners.",
      metrics: [
        { value: "Custom", label: "Pricing" },
        { value: "Direct", label: "Founder Access" },
      ],
    },
    {
      client: "Partnership Program",
      industry: "All Industries",
      icon: Heart,
      description: "Become part of our founding partner network. Build together as we grow.",
      metrics: [
        { value: "Collaborative", label: "Approach" },
        { value: "Mutual", label: "Success" },
      ],
    },
    {
      client: "Innovation Labs",
      industry: "Technology & Startups",
      icon: Code,
      description: "Work with our team on forward-looking solutions and bring new ideas to life.",
      metrics: [
        { value: "Innovative", label: "Solutions" },
        { value: "Forward", label: "Thinking" },
      ],
    },
    {
      client: "Custom Solutions",
      industry: "Enterprise & Finance",
      icon: Building,
      description: "Tailored technology built specifically for your business workflows and goals.",
      metrics: [
        { value: "Dedicated", label: "Team" },
        { value: "Long-Term", label: "Partnership" },
      ],
    },
  ];

  const industries = [
    "E-commerce",
    "Healthcare",
    "Finance",
    "Education",
    "Real Estate",
    "Retail",
    "Consulting",
    "Manufacturing",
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
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00D9FF] rounded-full blur-[120px] opacity-20"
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
              <span className="text-sm text-[#00D9FF]">Partnerships</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Building Our{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                First Success Stories
              </span>
            </h1>

            <p className="text-xl text-[#94A3B8] mb-8 max-w-3xl mx-auto leading-relaxed">
              Every great technology company starts with its first partnership. We're looking for
              businesses that want to turn ideas into meaningful digital solutions — and we'll work
              hard to make those projects a success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="relative overflow-hidden bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20">
              {/* Glow Effect */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#00D9FF] rounded-full blur-[120px] opacity-20"></div>

              <div className="relative z-10 p-8 lg:p-12">
                <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/20 mb-6">
                  <Sparkles className="w-4 h-4 text-[#00D9FF]" />
                  <span className="text-sm text-[#00D9FF]">Featured Opportunity</span>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <div className="text-sm text-[#00D9FF] mb-2">{featuredCase.industry}</div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-[#F8FAFC] mb-6">
                      {featuredCase.client}
                    </h2>
                    <p className="text-xl text-[#94A3B8] mb-8 leading-relaxed">
                      {featuredCase.description}
                    </p>

                    <div className="space-y-6 mb-8">
                      <div>
                        <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">The Opportunity</h3>
                        <p className="text-[#94A3B8]">{featuredCase.challenge}</p>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">How We Work</h3>
                        <p className="text-[#94A3B8]">{featuredCase.solution}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-8">
                      <h3 className="text-lg font-bold text-[#F8FAFC]">What You Can Expect:</h3>
                      {featuredCase.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-[#00D9FF] flex-shrink-0" />
                          <span className="text-[#94A3B8]">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link to="/contact">
                      <Button className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300">
                        Start Your Success Story
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#F8FAFC] mb-6">What Early Partners Get:</h3>
                    <div className="grid grid-cols-2 gap-6">
                      {featuredCase.results.map((result, index) => (
                        <motion.div
                          key={result.label}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Card className="bg-[#020617]/50 border-[#00D9FF]/20 p-6 text-center">
                            <div className="text-4xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent mb-2">
                              {result.metric}
                            </div>
                            <div className="text-sm text-[#94A3B8]">{result.label}</div>
                          </Card>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-8 bg-[#020617]/50 rounded-2xl p-6 border border-[#00D9FF]/20">
                      <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[#020617]/50"></div>
                        <Code className="w-20 h-20 text-[#00D9FF] relative z-10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* More Case Studies Grid */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Ways to{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Partner With Us
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Flexible options for becoming one of our first partners
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <motion.div
                  key={study.client}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] h-full">
                    <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-[#020617]/50"></div>
                      <Icon className="w-16 h-16 text-[#00D9FF] relative z-10" />
                    </div>
                    <div className="p-6">
                      <div className="text-sm text-[#00D9FF] mb-2">{study.industry}</div>
                      <h3 className="text-2xl font-bold text-[#F8FAFC] mb-3 group-hover:text-[#00D9FF] transition-colors">
                        {study.client}
                      </h3>
                      <p className="text-[#94A3B8] mb-6 leading-relaxed">
                        {study.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {study.metrics.map((metric) => (
                          <div key={metric.label} className="text-center">
                            <div className="text-2xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent mb-1">
                              {metric.value}
                            </div>
                            <div className="text-xs text-[#94A3B8]">{metric.label}</div>
                          </div>
                        ))}
                      </div>

                      <Link
                        to="/contact"
                        className="inline-flex items-center text-[#00D9FF] hover:text-[#00F5C3] transition-colors"
                      >
                        Start a Conversation
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Industries We{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Work With
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Bringing automation and digital solutions to diverse business sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 p-6 text-center">
                  <div className="text-lg font-bold text-[#F8FAFC] group-hover:text-[#00D9FF] transition-colors">
                    {industry}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative overflow-hidden bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20 p-12 text-center">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00D9FF] rounded-full blur-[120px] opacity-20"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00F5C3] rounded-full blur-[120px] opacity-20"></div>

              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Ready to Become Our Next{" "}
                  <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                    Success Story?
                  </span>
                </h2>
                <p className="text-xl text-[#94A3B8] mb-8 max-w-2xl mx-auto">
                  Let's discuss how AI automation and intelligent systems can move your business
                  forward — starting with a free consultation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-8"
                    >
                      Schedule Free Consultation
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/services">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10 text-lg px-8"
                    >
                      View Our Services
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
