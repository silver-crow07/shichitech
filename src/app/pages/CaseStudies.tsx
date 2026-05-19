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
    client: "TechStart Inc",
    industry: "E-commerce",
    description: "How we helped TechStart automate their entire sales process and achieve 250% revenue growth in 6 months.",
    challenge: "Manual order processing was causing delays and losing customers to competitors.",
    solution: "Implemented AI-powered automation for order processing, inventory management, and customer communication.",
    results: [
      { metric: "+250%", label: "Revenue Growth" },
      { metric: "-80%", label: "Processing Time" },
      { metric: "+180%", label: "Customer Satisfaction" },
      { metric: "40hrs", label: "Saved Per Week" },
    ],
    features: [
      "Automated order processing system",
      "AI-powered inventory prediction",
      "WhatsApp business automation",
      "Real-time analytics dashboard",
      "CRM integration",
    ],
    icon: ShoppingCart,
  };

  const caseStudies = [
    {
      client: "HealthCare Plus",
      industry: "Healthcare",
      icon: Heart,
      description: "Revolutionized patient management and reduced administrative overhead by 70%.",
      metrics: [
        { value: "-70%", label: "Admin Time" },
        { value: "+150%", label: "Patient Capacity" },
      ],
    },
    {
      client: "FinancePro",
      industry: "Finance",
      icon: DollarSign,
      description: "Automated lead generation and increased conversions by 180%.",
      metrics: [
        { value: "+180%", label: "Lead Generation" },
        { value: "+95%", label: "Conversion Rate" },
      ],
    },
    {
      client: "EduLearn Platform",
      industry: "Education",
      icon: GraduationCap,
      description: "Built a scalable learning management system serving 50,000+ students.",
      metrics: [
        { value: "50k+", label: "Active Users" },
        { value: "+200%", label: "Engagement" },
      ],
    },
    {
      client: "PropTech Solutions",
      industry: "Real Estate",
      icon: Home,
      description: "Created an AI-powered property matching system that increased sales by 120%.",
      metrics: [
        { value: "+120%", label: "Sales Growth" },
        { value: "-60%", label: "Time to Close" },
      ],
    },
    {
      client: "RetailMax",
      industry: "Retail",
      icon: ShoppingCart,
      description: "Implemented omnichannel automation connecting online and offline operations.",
      metrics: [
        { value: "+300%", label: "Online Sales" },
        { value: "99.9%", label: "Uptime" },
      ],
    },
    {
      client: "ConsultCorp",
      industry: "Consulting",
      icon: Users,
      description: "Developed custom CRM and project management system for enterprise consulting.",
      metrics: [
        { value: "+85%", label: "Productivity" },
        { value: "$2M+", label: "Revenue Impact" },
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
              <span className="text-sm text-[#00D9FF]">Success Stories</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Real Results from{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Real Businesses
              </span>
            </h1>

            <p className="text-xl text-[#94A3B8] mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover how we've helped businesses across industries achieve remarkable growth 
              through AI automation and intelligent systems.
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
                  <span className="text-sm text-[#00D9FF]">Featured Case Study</span>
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
                        <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">The Challenge</h3>
                        <p className="text-[#94A3B8]">{featuredCase.challenge}</p>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">Our Solution</h3>
                        <p className="text-[#94A3B8]">{featuredCase.solution}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-8">
                      <h3 className="text-lg font-bold text-[#F8FAFC]">Key Features Delivered:</h3>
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
                    <h3 className="text-2xl font-bold text-[#F8FAFC] mb-6">Results Achieved:</h3>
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
              More{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Success Stories
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Transforming businesses across industries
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
                        Read Full Story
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
                Serve
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Delivering results across multiple sectors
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
                  Let's discuss how we can help you achieve similar results with AI automation 
                  and intelligent systems.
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
