import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Target,
  Eye,
  Heart,
  Zap,
  Shield,
  Users,
  TrendingUp,
  Award,
  Code,
  Globe,
  Bot,
  Database,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function About() {
  const values = [
    {
      icon: Zap,
      title: "Innovation First",
      description: "We embrace cutting-edge technologies and innovative solutions to stay ahead.",
    },
    {
      icon: Shield,
      title: "Security & Trust",
      description: "Your data security and trust are our top priorities in everything we do.",
    },
    {
      icon: Heart,
      title: "Client Success",
      description: "Your goals drive our decisions. We measure ourselves by the outcomes we create for clients.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work as an extension of your team, fostering transparent partnerships.",
    },
  ];

  const timeline = [
    { year: "May 2026", title: "Shichi Tech Founded", description: "Started in Mumbai with a clear vision — to help businesses put practical AI and software to work" },
    { year: "Today", title: "Building First Partnerships", description: "Working hands-on with early adopters to deliver real solutions and lasting results" },
    { year: "Next", title: "Growing the Team", description: "Expanding our engineering and design capabilities as our projects scale" },
    { year: "Ahead", title: "Standardized Offerings", description: "Introducing ready-to-deploy automation products alongside custom engagements" },
    { year: "Long Term", title: "Growing With Our Clients", description: "Earning trust project by project and expanding to serve more industries and markets" },
  ];

  const technologies = [
    { icon: Code, name: "React & Next.js" },
    { icon: Bot, name: "TensorFlow & PyTorch" },
    { icon: Database, name: "PostgreSQL & MongoDB" },
    { icon: Globe, name: "AWS & Azure" },
    { icon: Code, name: "Python & Node.js" },
    { icon: Bot, name: "OpenAI & Claude" },
  ];

  const team = [
    {
      name: "Ganesh Budharapu",
      role: "Co-Founder & CEO",
      bio: "Former Google AI researcher with deep expertise in machine learning and business strategy",
      image: "/images/ganesh.jpeg",
    },
    {
      name: "Shubham Chaudhary",
      role: "Co-Founder & CTO",
      bio: "Ex-Tesla engineer specializing in scalable systems and infrastructure",
      image: "/images/shubham.jpeg",
    },
    {
      name: "Hemant Sharma",
      role: "Lead Developer & Product",
      bio: "Full-stack developer passionate about creating elegant solutions",
      image: "/images/hemant.jpeg",
    },
    {
      name: "Dipanshu Yadav",
      role: "Strategy & Operations",
      bio: "Operations expert focused on efficiency and client success",
      image: "",
    },
  ];

  const stats = [
    { value: "2", label: "Co-Founders" },
    { value: "4+", label: "Team Members" },
    { value: "2026", label: "Founded in Mumbai" },
    { value: "Direct", label: "Founder-Led Projects" },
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

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#071426] border border-[#00D9FF]/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#00D9FF]" />
              <span className="text-sm text-[#00D9FF]">About Shichi Tech</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Building the{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Future of Business
              </span>{" "}
              Automation
            </h1>

            <p className="text-xl text-[#94A3B8] leading-relaxed">
              Shichi Tech is a Mumbai-based technology startup focused on creating practical digital
              solutions for modern businesses. We combine technology, design, and problem-solving to
              help organizations build stronger digital experiences and turn ideas into working products.
            </p>
          </motion.div>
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

      {/* Mission & Vision */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-8 h-full">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 border border-[#00D9FF]/20 mb-6">
                  <Target className="w-8 h-8 text-[#00D9FF]" />
                </div>
                <h2 className="text-3xl font-bold text-[#F8FAFC] mb-4">Our Mission</h2>
                <p className="text-lg text-[#94A3B8] leading-relaxed">
                  To help businesses harness practical technology — automation, web platforms, and
                  custom software — that drives efficiency and growth. We believe every business
                  deserves solutions built around its real needs.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-8 h-full">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 border border-[#00D9FF]/20 mb-6">
                  <Eye className="w-8 h-8 text-[#00D9FF]" />
                </div>
                <h2 className="text-3xl font-bold text-[#F8FAFC] mb-4">Our Vision</h2>
                <p className="text-lg text-[#94A3B8] leading-relaxed">
                  To grow into a trusted technology partner for businesses across India and
                  beyond — known for quality, honesty, and long-term relationships. We envision a
                  future where every business can put modern technology to work.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Shichi Tech */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Shichi Tech?
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              We combine deep technical expertise with a passion for innovation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Founder-Led Projects",
                description: "Every engagement is guided directly by our founders — with senior involvement from day one",
                icon: Award,
              },
              {
                title: "Expert Team",
                description: "Engineers and problem-solvers who have worked at leading technology companies",
                icon: Users,
              },
              {
                title: "Agile & Responsive",
                description: "A lean team that adapts quickly, communicates clearly, and moves fast without cutting corners",
                icon: Zap,
              },
              {
                title: "Scalable Solutions",
                description: "Systems designed to grow with your business, from first release onward",
                icon: TrendingUp,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-6 h-full hover:border-[#00D9FF] transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20">
                        <Icon className="w-6 h-6 text-[#00D9FF]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">{item.title}</h3>
                        <p className="text-[#94A3B8]">{item.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Core Values
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] p-6 h-full text-center">
                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4">
                      <Icon className="w-8 h-8 text-[#00D9FF]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#00D9FF] transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-[#94A3B8]">{value.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8]">
              Where we started — and where we're headed
            </p>
          </motion.div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-6">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00D9FF] to-[#00F5C3] flex items-center justify-center text-[#020617] font-bold text-xl">
                        {item.year}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">{item.title}</h3>
                      <p className="text-lg text-[#94A3B8]">{item.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Leadership
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              The people behind Shichi Tech
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] overflow-hidden">
                  <div className="aspect-square bg-[#071426] flex items-center justify-center relative overflow-hidden">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-[#020617]/50"></div>
                        <Users className="w-16 h-16 text-[#00D9FF] relative z-10" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#F8FAFC] mb-1">{member.name}</h3>
                    <div className="text-[#00D9FF] mb-3">{member.role}</div>
                    <p className="text-sm text-[#94A3B8]">{member.bio}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Technologies We{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Use
              </span>
            </h2>
            <p className="text-xl text-[#94A3B8] max-w-3xl mx-auto">
              Modern, proven tools and platforms powering our solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 p-6 text-center">
                    <Icon className="w-10 h-10 text-[#00D9FF] mx-auto mb-3" />
                    <div className="text-sm text-[#F8FAFC]">{tech.name}</div>
                  </Card>
                </motion.div>
              );
            })}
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
                  Let's Build Something{" "}
                  <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                    Meaningful
                  </span>
                </h2>
                <p className="text-xl text-[#94A3B8] mb-8 max-w-2xl mx-auto">
                  Whether you're launching something new or improving an existing digital product,
                  we'd love to hear what you want to build.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-8"
                    >
                      Start a Conversation
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/case-studies">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10 text-lg px-8"
                    >
                      See Partnership Options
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
