import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Globe,
  Bot,
  MessageSquare,
  LayoutDashboard,
  Calendar,
  Code,
  ChevronRight,
  Star,
  CheckCircle2,
  Play,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";

export function Home() {
  const stats = [
    { value: "Launched", label: "May 2026" },
    { value: "4+", label: "Expert Team" },
    { value: "30+yrs", label: "Combined Experience" },
    { value: "100%", label: "Commitment" },
  ];

  const services = [
    {
      icon: Bot,
      title: "AI Automation",
      description: "Intelligent automation solutions that transform your business operations and boost productivity.",
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Modern, responsive websites built with cutting-edge technologies for maximum performance.",
    },
    {
      icon: LayoutDashboard,
      title: "CRM Systems",
      description: "Custom CRM solutions to manage customer relationships and streamline your sales process.",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Automation",
      description: "Automate customer communication and support through intelligent WhatsApp integration.",
    },
    {
      icon: LayoutDashboard,
      title: "Dashboard Systems",
      description: "Real-time analytics dashboards that provide actionable insights for better decisions.",
    },
    {
      icon: Calendar,
      title: "Booking Systems",
      description: "Seamless appointment and booking management systems for your business needs.",
    },
  ];

  const whyChooseUs = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Rapid development and deployment without compromising quality.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security measures to protect your business data.",
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Systems that grow with your business needs.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced developers and AI specialists at your service.",
    },
  ];

  const process = [
    { step: "01", title: "Consultation", description: "Understand your business needs and goals" },
    { step: "02", title: "Strategy", description: "Design a tailored automation strategy" },
    { step: "03", title: "Development", description: "Build and integrate cutting-edge solutions" },
    { step: "04", title: "Launch & Scale", description: "Deploy and optimize for growth" },
  ];

  const caseStudies = [
    {
      client: "Seeking Early Adopters",
      industry: "All Industries Welcome",
      result: "Pilot Pricing Available",
      image: "partnership opportunity",
    },
    {
      client: "Innovation Partners",
      industry: "Co-create Solutions",
      result: "Special Launch Rates",
      image: "startup partnership",
    },
    {
      client: "Your Success Story",
      industry: "Be Our First Case",
      result: "Dedicated Team Support",
      image: "your business here",
    },
  ];

  const testimonials = [
    {
      name: "Ganesh Budharapu",
      company: "Co-Founder & CEO",
      text: "We founded Shichi Tech to solve real business problems with AI. We are passionate about building solutions that create lasting impact.",
      rating: 5,
    },
    {
      name: "Shubham Chaudhary",
      company: "Co-Founder & CTO",
      text: "Having worked at Tesla and other leading companies, we know what excellence looks like. We are building it into Shichi Tech.",
      rating: 5,
    },
    {
      name: "Our Mission",
      company: "Empower Every Business",
      text: "We believe every company deserves access to enterprise-grade AI. We are committed to making that happen.",
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: "Shichi Tech is brand new - why should I trust you?",
      answer: "Our founders bring 30+ years of combined experience from Google, Tesla, and leading companies. We are not new to technology - we are new as a company.",
    },
    {
      question: "How is pricing structured for startups like yours?",
      answer: "We offer flexible, customized pricing for early adopters. Many startups work with us on special pilot rates because we value long-term partnerships.",
    },
    {
      question: "What kind of support do you provide?",
      answer: "As a new company, we are deeply invested in our early clients. You get dedicated support, direct access to founders, and flexible timelines.",
    },
    {
      question: "Do you work with businesses our size?",
      answer: "Yes! We work with companies of all sizes. Being new, we are especially excited about partnering with fellow startup-stage businesses.",
    },
    {
      question: "What makes Shichi Tech different?",
      answer: "We combine Silicon Valley expertise with a startup mentality - lean, fast, and obsessed with results. We are building a company we would want to work with.",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Grid Background Pattern */}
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
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Glow */}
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
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00F5C3] rounded-full blur-[120px] opacity-20"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.2, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#071426] border border-[#00D9FF]/20 mb-6">
                <Sparkles className="w-4 h-4 text-[#00D9FF]" />
                <span className="text-sm text-[#00D9FF]">AI-Powered Business Automation</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                We Build{" "}
                <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                  Smarter Systems
                </span>{" "}
                That Scale Businesses
              </h1>
              
              <p className="text-xl text-[#94A3B8] mb-8 leading-relaxed">
                Transform your business with cutting-edge AI automation, custom software development, 
                and intelligent systems designed for exponential growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-8"
                  >
                    Get Started
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10 text-lg px-8"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* Floating Cards */}
                <motion.div
                  className="absolute top-0 right-0 bg-[#071426]/80 backdrop-blur-xl border border-[#00D9FF]/20 rounded-2xl p-4 shadow-[0_0_40px_rgba(0,217,255,0.2)]"
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-[#00D9FF] to-[#00F5C3] rounded-lg">
                      <TrendingUp className="w-6 h-6 text-[#020617]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#F8FAFC]">+250%</div>
                      <div className="text-sm text-[#94A3B8]">Revenue Growth</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-20 left-0 bg-[#071426]/80 backdrop-blur-xl border border-[#00F5C3]/20 rounded-2xl p-4 shadow-[0_0_40px_rgba(0,245,195,0.2)]"
                  animate={{
                    y: [0, 20, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-[#00F5C3] to-[#00D9FF] rounded-lg">
                      <Bot className="w-6 h-6 text-[#020617]" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#F8FAFC]">AI Powered</div>
                      <div className="text-sm text-[#94A3B8]">Automation</div>
                    </div>
                  </div>
                </motion.div>

                {/* Center Dashboard Visual */}
                <div className="relative bg-gradient-to-br from-[#071426] to-[#020617] border border-[#00D9FF]/20 rounded-3xl p-8 shadow-[0_0_60px_rgba(0,217,255,0.3)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-[#94A3B8]">Business Metrics</div>
                      <div className="text-xs text-[#00D9FF]">Live</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-[#020617]/50 rounded-xl p-4 border border-[#00D9FF]/10">
                          <div className="h-2 bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] rounded-full mb-2"></div>
                          <div className="h-2 bg-[#071426] rounded-full w-3/4"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-[#94A3B8]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#071426] border border-[#00D9FF]/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#00D9FF]" />
              <span className="text-sm text-[#00D9FF]">Our Services</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Transform Your Business with{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                AI-Powered Solutions
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Cutting-edge technology tailored to your unique business needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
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
                    <div className="relative z-10">
                      <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4 group-hover:from-[#00D9FF]/30 group-hover:to-[#00F5C3]/30 transition-all duration-300">
                        <Icon className="w-6 h-6 text-[#00D9FF]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#00D9FF] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[#94A3B8] leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <Link
                        to="/services"
                        className="inline-flex items-center text-[#00D9FF] hover:text-[#00F5C3] transition-colors"
                      >
                        Learn more
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Shichi Tech
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              We deliver exceptional results through innovation and expertise
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/10 to-[#00F5C3]/10 border border-[#00D9FF]/20 mb-4">
                    <Icon className="w-8 h-8 text-[#00D9FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">{item.title}</h3>
                  <p className="text-[#94A3B8]">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Automation Showcase */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#071426] border border-[#00D9FF]/20 mb-6">
                <Bot className="w-4 h-4 text-[#00D9FF]" />
                <span className="text-sm text-[#00D9FF]">AI Automation</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Automate Everything with{" "}
                <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                  Artificial Intelligence
                </span>
              </h2>
              <p className="text-xl text-[#94A3B8] mb-8">
                Our AI-powered automation solutions handle repetitive tasks, analyze data, 
                and make intelligent decisions 24/7, freeing your team to focus on strategic growth.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Intelligent process automation",
                  "Predictive analytics & insights",
                  "Natural language processing",
                  "Machine learning integration",
                ].map((feature) => (
                  <li key={feature} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00D9FF] flex-shrink-0" />
                    <span className="text-[#F8FAFC]">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services">
                <Button className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300">
                  Explore AI Solutions
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#071426] to-[#020617] border border-[#00D9FF]/20 rounded-3xl p-8 shadow-[0_0_60px_rgba(0,217,255,0.3)]">
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="flex items-center space-x-4 bg-[#020617]/50 rounded-xl p-4 border border-[#00D9FF]/10"
                      animate={{
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#00F5C3] flex items-center justify-center">
                        <Bot className="w-6 h-6 text-[#020617]" />
                      </div>
                      <div className="flex-1">
                        <div className="h-3 bg-gradient-to-r from-[#00D9FF] to-transparent rounded-full mb-2"></div>
                        <div className="h-2 bg-[#071426] rounded-full w-2/3"></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our Proven{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Process
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              From concept to launch in four strategic steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-6 h-full">
                  <div className="text-6xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">{step.title}</h3>
                  <p className="text-[#94A3B8]">{step.description}</p>
                </Card>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#00D9FF] to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Success{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Stories
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Real results from real businesses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.client}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group relative bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] overflow-hidden h-full">
                  <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[#020617]/50"></div>
                    <Code className="w-16 h-16 text-[#00D9FF] relative z-10" />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-[#00D9FF] mb-2">{study.industry}</div>
                    <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">{study.client}</h3>
                    <div className="text-2xl font-bold bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent mb-4">
                      {study.result}
                    </div>
                    <Link
                      to="/case-studies"
                      className="inline-flex items-center text-[#00D9FF] hover:text-[#00F5C3] transition-colors"
                    >
                      View Case Study
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/case-studies">
              <Button
                variant="outline"
                className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10"
              >
                View All Case Studies
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              What Our{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Clients Say
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Trusted by businesses worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-6 h-full">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#00D9FF] fill-[#00D9FF]" />
                    ))}
                  </div>
                  <p className="text-[#F8FAFC] mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div>
                    <div className="font-bold text-[#F8FAFC]">{testimonial.name}</div>
                    <div className="text-sm text-[#94A3B8]">{testimonial.company}</div>
                  </div>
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
              Everything you need to know about our services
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

      {/* Final CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="relative overflow-hidden bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20 p-12 text-center">
              {/* Glow Effects */}
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00D9FF] rounded-full blur-[120px] opacity-20"></div>
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00F5C3] rounded-full blur-[120px] opacity-20"></div>

              <div className="relative z-10">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Ready to{" "}
                  <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                    Transform Your Business?
                  </span>
                </h2>
                <p className="text-xl text-[#94A3B8] mb-8 max-w-2xl mx-auto">
                  Let's build something extraordinary together. Get started with a free consultation today.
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
                      Explore Services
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
