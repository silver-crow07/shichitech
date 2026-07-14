import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Bot,
  Globe,
  LayoutDashboard,
  MessageSquare,
  Calendar,
  Code,
  Database,
  Zap,
  Shield,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function Services() {
  const mainServices = [
    {
      icon: Bot,
      title: "AI Automation",
      description: "Intelligent automation solutions that transform your business operations and boost productivity exponentially.",
      features: [
        "Process automation & optimization",
        "Machine learning integration",
        "Predictive analytics",
        "Natural language processing",
        "Computer vision solutions",
        "Custom AI model development",
      ],
      benefits: "Save 40+ hours per week with intelligent automation",
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Modern, responsive websites built with cutting-edge technologies for maximum performance and conversion.",
      features: [
        "Custom web applications",
        "E-commerce platforms",
        "Progressive web apps (PWA)",
        "Responsive design",
        "SEO optimization",
        "Performance optimization",
      ],
      benefits: "Increase conversions by up to 250%",
    },
    {
      icon: Database,
      title: "CRM Systems",
      description: "Custom CRM solutions to manage customer relationships, streamline sales, and boost revenue.",
      features: [
        "Lead management",
        "Sales pipeline automation",
        "Customer insights & analytics",
        "Email marketing integration",
        "Contact management",
        "Reporting & forecasting",
      ],
      benefits: "Close 40% more deals with smart CRM",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Automation",
      description: "Automate customer communication and support through intelligent WhatsApp integration.",
      features: [
        "Chatbot development",
        "Automated responses",
        "Broadcast messaging",
        "Customer support automation",
        "Order management",
        "Analytics & reporting",
      ],
      benefits: "Handle 10x more customer inquiries",
    },
    {
      icon: LayoutDashboard,
      title: "Dashboard Systems",
      description: "Real-time analytics dashboards that provide actionable insights for better decision-making.",
      features: [
        "Custom dashboards",
        "Real-time data visualization",
        "KPI tracking",
        "Automated reporting",
        "Multi-source integration",
        "Mobile-responsive design",
      ],
      benefits: "Make data-driven decisions 5x faster",
    },
    {
      icon: Calendar,
      title: "Booking Systems",
      description: "Seamless appointment and booking management systems for your business needs.",
      features: [
        "Online scheduling",
        "Automated reminders",
        "Payment integration",
        "Calendar synchronization",
        "Client management",
        "Resource allocation",
      ],
      benefits: "Reduce no-shows by 70%",
    },
  ];

  const additionalServices = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored software solutions designed specifically for your business requirements.",
    },
    {
      icon: Zap,
      title: "API Integration",
      description: "Seamless integration of third-party services and APIs into your systems.",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security measures and compliance solutions.",
    },
    {
      icon: TrendingUp,
      title: "Lead Generation Systems",
      description: "Automated lead capture and nurturing systems to grow your business.",
    },
    {
      icon: Users,
      title: "Team Collaboration Tools",
      description: "Custom tools to enhance team productivity and collaboration.",
    },
    {
      icon: Database,
      title: "Data Analytics",
      description: "Advanced analytics and business intelligence solutions.",
    },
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
              <span className="text-sm text-[#00D9FF]">Our Services</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Enterprise-Grade{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Solutions
              </span>
              <br />
              for Modern Businesses
            </h1>

            <p className="text-xl text-[#94A3B8] mb-8 max-w-3xl mx-auto leading-relaxed">
              We are a new company with deep expertise. As an early-stage founder ourselves, we understand your challenges. 
              Flexible pricing and dedicated support for early adopters.
            </p>

            <Link to="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-8"
              >
                Schedule Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-12">
            {mainServices.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="relative overflow-hidden bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)]">
                    <div className={`grid lg:grid-cols-2 gap-8 p-8 lg:p-12 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                      <div className={`space-y-6 ${!isEven ? 'lg:order-2' : ''}`}>
                        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 border border-[#00D9FF]/20">
                          <Icon className="w-8 h-8 text-[#00D9FF]" />
                        </div>

                        <h2 className="text-3xl lg:text-4xl font-bold text-[#F8FAFC]">
                          {service.title}
                        </h2>

                        <p className="text-lg text-[#94A3B8] leading-relaxed">
                          {service.description}
                        </p>

                        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/20">
                          <TrendingUp className="w-4 h-4 text-[#00D9FF]" />
                          <span className="text-sm text-[#00D9FF]">{service.benefits}</span>
                        </div>

                        <Link to="/contact">
                          <Button className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-300">
                            Get Started
                            <ArrowRight className="ml-2 w-5 h-5" />
                          </Button>
                        </Link>
                      </div>

                      <div className={`space-y-4 ${!isEven ? 'lg:order-1' : ''}`}>
                        <h3 className="text-xl font-bold text-[#F8FAFC] mb-4">Key Features:</h3>
                        <div className="grid gap-3">
                          {service.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-start space-x-3 bg-[#020617]/50 rounded-lg p-3 border border-[#00D9FF]/10"
                            >
                              <CheckCircle2 className="w-5 h-5 text-[#00D9FF] flex-shrink-0 mt-0.5" />
                              <span className="text-[#F8FAFC]">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Additional{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Capabilities
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              More ways we can help transform your business
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group relative bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] p-6 h-full">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4">
                      <Icon className="w-6 h-6 text-[#00D9FF]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#00D9FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#94A3B8] leading-relaxed">
                      {service.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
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
                  Not Sure Where to{" "}
                  <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                    Start?
                  </span>
                </h2>
                <p className="text-xl text-[#94A3B8] mb-8 max-w-2xl mx-auto">
                  Schedule a free consultation with our experts. We'll analyze your needs 
                  and recommend the perfect solution for your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-8"
                    >
                      Book Free Consultation
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/case-studies">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10 text-lg px-8"
                    >
                      View Case Studies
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
