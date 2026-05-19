import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Search,
  Calendar,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Bot,
  Code,
  Zap,
  LayoutDashboard,
  Globe,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";

export function Blog() {
  const featuredPost = {
    title: "The Future of AI Automation in Business: 2024 Trends",
    excerpt: "Discover the latest AI automation trends transforming how businesses operate, from intelligent process automation to predictive analytics.",
    category: "AI & Automation",
    author: "Alex Chen",
    date: "May 15, 2024",
    readTime: "8 min read",
    image: "ai automation trends",
  };

  const blogPosts = [
    {
      title: "How to Choose the Right CRM System for Your Business",
      excerpt: "A comprehensive guide to selecting a CRM that aligns with your business goals and scales with growth.",
      category: "CRM Systems",
      author: "Sarah Johnson",
      date: "May 12, 2024",
      readTime: "6 min read",
      icon: LayoutDashboard,
    },
    {
      title: "WhatsApp Business Automation: Complete Guide",
      excerpt: "Learn how to automate customer communication and boost engagement using WhatsApp Business API.",
      category: "Automation",
      author: "Michael Rodriguez",
      date: "May 10, 2024",
      readTime: "7 min read",
      icon: Bot,
    },
    {
      title: "Building Scalable Web Applications: Best Practices",
      excerpt: "Essential practices for developing web applications that can handle growth and maintain performance.",
      category: "Development",
      author: "Emily Watson",
      date: "May 8, 2024",
      readTime: "10 min read",
      icon: Code,
    },
    {
      title: "ROI of Business Automation: Case Studies",
      excerpt: "Real-world examples showing how businesses achieved 200%+ ROI with intelligent automation.",
      category: "Case Studies",
      author: "Alex Chen",
      date: "May 5, 2024",
      readTime: "9 min read",
      icon: TrendingUp,
    },
    {
      title: "AI-Powered Dashboards: Data Visualization Trends",
      excerpt: "How AI is revolutionizing business intelligence and data visualization for better decision-making.",
      category: "Analytics",
      author: "Sarah Johnson",
      date: "May 3, 2024",
      readTime: "6 min read",
      icon: LayoutDashboard,
    },
    {
      title: "No-Code vs Custom Development: Which is Right?",
      excerpt: "Compare no-code platforms with custom development to make informed decisions for your project.",
      category: "Development",
      author: "Michael Rodriguez",
      date: "May 1, 2024",
      readTime: "8 min read",
      icon: Code,
    },
  ];

  const categories = [
    { name: "All Posts", count: 48 },
    { name: "AI & Automation", count: 15 },
    { name: "Development", count: 12 },
    { name: "CRM Systems", count: 8 },
    { name: "Case Studies", count: 7 },
    { name: "Analytics", count: 6 },
  ];

  const recentPosts = [
    { title: "Top 10 AI Tools for Business in 2024", date: "May 14, 2024" },
    { title: "Implementing ChatGPT in Your Business", date: "May 11, 2024" },
    { title: "E-commerce Automation Success Stories", date: "May 9, 2024" },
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
              <span className="text-sm text-[#00D9FF]">Insights & Resources</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Stay Ahead with{" "}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                Latest Insights
              </span>
            </h1>

            <p className="text-xl text-[#94A3B8] mb-8 max-w-3xl mx-auto leading-relaxed">
              Expert insights on AI automation, business growth, and technology trends
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
              <Input
                type="text"
                placeholder="Search articles..."
                className="pl-12 h-14 bg-[#071426] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF] focus:ring-[#00D9FF]/20 text-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="relative overflow-hidden bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Image */}
                <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#020617]/50"></div>
                  <Bot className="w-24 h-24 text-[#00D9FF] relative z-10" />
                </div>

                {/* Content */}
                <div className="p-8 lg:py-12 lg:pr-12">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/20 mb-4">
                    <Sparkles className="w-3 h-3 text-[#00D9FF]" />
                    <span className="text-xs text-[#00D9FF]">Featured Article</span>
                  </div>

                  <div className="text-sm text-[#00D9FF] mb-2">{featuredPost.category}</div>
                  
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#F8FAFC] mb-4 hover:text-[#00D9FF] transition-colors cursor-pointer">
                    {featuredPost.title}
                  </h2>

                  <p className="text-lg text-[#94A3B8] mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center space-x-6 text-sm text-[#94A3B8] mb-6">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <Button className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300">
                    Read Full Article
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid with Sidebar */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#071426]/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-[#F8FAFC] mb-8">Latest Articles</h2>
              </motion.div>

              <div className="grid gap-6">
                {blogPosts.map((post, index) => {
                  const Icon = post.icon;
                  return (
                    <motion.div
                      key={post.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="group bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 hover:border-[#00D9FF] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,217,255,0.3)] overflow-hidden">
                        <div className="grid md:grid-cols-3 gap-6 p-6">
                          {/* Icon/Image */}
                          <div className="aspect-video md:aspect-square bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[#020617]/50"></div>
                            <Icon className="w-12 h-12 text-[#00D9FF] relative z-10" />
                          </div>

                          {/* Content */}
                          <div className="md:col-span-2">
                            <div className="text-sm text-[#00D9FF] mb-2">{post.category}</div>
                            <h3 className="text-xl font-bold text-[#F8FAFC] mb-2 group-hover:text-[#00D9FF] transition-colors cursor-pointer">
                              {post.title}
                            </h3>
                            <p className="text-[#94A3B8] mb-4 leading-relaxed line-clamp-2">
                              {post.excerpt}
                            </p>
                            <div className="flex items-center flex-wrap gap-4 text-sm text-[#94A3B8]">
                              <div className="flex items-center space-x-1">
                                <User className="w-4 h-4" />
                                <span>{post.author}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{post.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{post.readTime}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-6">
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.name}
                        className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-[#020617]/50 text-[#94A3B8] hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all duration-200"
                      >
                        <span>{category.name}</span>
                        <span className="text-sm">{category.count}</span>
                      </button>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Recent Posts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="bg-[#071426]/50 backdrop-blur-sm border-[#00D9FF]/20 p-6">
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-4">Recent Posts</h3>
                  <div className="space-y-4">
                    {recentPosts.map((post) => (
                      <div
                        key={post.title}
                        className="pb-4 border-b border-[#00D9FF]/10 last:border-0 last:pb-0 cursor-pointer group"
                      >
                        <h4 className="text-[#F8FAFC] group-hover:text-[#00D9FF] transition-colors mb-2">
                          {post.title}
                        </h4>
                        <div className="flex items-center space-x-2 text-sm text-[#94A3B8]">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Newsletter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20 p-6">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 mb-4">
                    <Zap className="w-6 h-6 text-[#00D9FF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">Subscribe to Newsletter</h3>
                  <p className="text-[#94A3B8] mb-4">
                    Get the latest insights delivered to your inbox
                  </p>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="mb-3 bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8]"
                  />
                  <Button className="w-full bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-300">
                    Subscribe
                  </Button>
                </Card>
              </motion.div>
            </div>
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
                  Ready to Transform{" "}
                  <span className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] bg-clip-text text-transparent">
                    Your Business?
                  </span>
                </h2>
                <p className="text-xl text-[#94A3B8] mb-8 max-w-2xl mx-auto">
                  Let's discuss how AI automation can drive growth for your business
                </p>
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617] hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 text-lg px-8"
                  >
                    Get Started Today
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
