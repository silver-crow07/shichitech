import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Search,
  Calendar,
  Clock,
  User,
  Users,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Bot,
  Code,
  Zap,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";

export function Blog() {
  const featuredPost = {
    title: "Why We Started Shichi Tech: Our Founding Story",
    excerpt:
      "Two technologists from Google and Tesla decided to build something new. Here is why we created Shichi Tech and what we are building.",
    category: "Founder Story",
    author: "Ganesh Budharapu & Shubham Chaudhary",
    date: "May 2026",
    readTime: "10 min read",
  };

  const blogPosts = [
    {
      title: "The Automation Mindset: Lessons from Building at Scale",
      excerpt:
        "What we learned building systems at Google and Tesla, and how we are applying those lessons to Shichi Tech.",
      category: "Founder Insights",
      author: "Shubham Chaudhary",
      date: "May 2026",
      readTime: "7 min read",
      icon: Code,
    },
    {
      title: "Why Every Growing Business Needs Automation",
      excerpt:
        "You cannot scale without automation. Here is how to think about automation as a strategic business tool.",
      category: "Business Strategy",
      author: "Ganesh Budharapu",
      date: "May 2026",
      readTime: "6 min read",
      icon: TrendingUp,
    },
    {
      title: "From Founder to Scale: Our Journey Begins",
      excerpt:
        "Why we left our previous roles to start Shichi Tech and what we believe is broken in the automation industry.",
      category: "Founder Story",
      author: "Ganesh & Shubham",
      date: "May 2026",
      readTime: "9 min read",
      icon: Sparkles,
    },
    {
      title: "Technology Choices: Building Shichi Tech from Day One",
      excerpt:
        "The tech stack we chose and why. Lessons learned and decisions we made for long-term scalability.",
      category: "Engineering",
      author: "Shubham Chaudhary",
      date: "May 2026",
      readTime: "8 min read",
      icon: Code,
    },
    {
      title: "What Working With Us Looks Like",
      excerpt: "From the first conversation to launch and support, here is how we partner with businesses on technology projects.",
      category: "Way of Working",
      author: "Hemant Sharma",
      date: "May 2026",
      readTime: "5 min read",
      icon: Users,
    },
  ];

  const categories = [
    { name: "All Posts", count: 6 },
    { name: "Founder Story", count: 2 },
    { name: "Founder Insights", count: 1 },
    { name: "Business Strategy", count: 1 },
    { name: "Engineering", count: 1 },
    { name: "Way of Working", count: 1 },
  ];

  const recentPosts = [
    { title: "Why We Started Shichi Tech: Our Founding Story", date: "May 2026" },
    { title: "The Automation Mindset: Lessons from Building at Scale", date: "May 2026" },
    { title: "Technology Choices: Building Shichi Tech from Day One", date: "May 2026" },
  ];

  return (
    <div className="text-white">
      {/* Hero */}
      <section className="pt-24 pb-12 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#071426] border border-[#00D9FF]/20 mb-6">
            <Sparkles className="w-4 h-4 text-[#00D9FF]" />
            <span className="text-sm text-[#00D9FF]">Insights & Resources</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Stay Ahead with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00F5C3]">Latest Insights</span>
          </h1>

          <p className="text-[#94A3B8] max-w-2xl mx-auto mb-8">
            Expert insights on AI automation, business growth, and technology trends
          </p>

          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
            <Input
              type="text"
              placeholder="Search articles..."
              className="pl-12 h-12 bg-[#071426] border-[#00D9FF]/20 text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#00D9FF]"
            />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Card className="p-6 bg-[#071426]/60 border-[#00D9FF]/20">
            <div className="grid lg:grid-cols-2 gap-6 items-center">
              <div className="aspect-video bg-gradient-to-br from-[#00D9FF]/20 to-[#00F5C3]/20 rounded-lg flex items-center justify-center">
                <Bot className="w-24 h-24 text-[#00D9FF]" />
              </div>
              <div>
                <div className="text-sm text-[#00D9FF] mb-2">{featuredPost.category}</div>
                <h2 className="text-2xl font-bold mb-3">{featuredPost.title}</h2>
                <p className="text-[#94A3B8] mb-4">{featuredPost.excerpt}</p>
                <div className="flex items-center space-x-4 text-sm text-[#94A3B8] mb-4">
                  <div className="flex items-center space-x-2"><User className="w-4 h-4" /><span>{featuredPost.author}</span></div>
                  <div className="flex items-center space-x-2"><Calendar className="w-4 h-4" /><span>{featuredPost.date}</span></div>
                  <div className="flex items-center space-x-2"><Clock className="w-4 h-4" /><span>{featuredPost.readTime}</span></div>
                </div>
                <Button className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617]">Read Full Article <ArrowRight className="ml-2 w-4 h-4" /></Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Grid + Sidebar */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold">Latest Articles</h3>

            <div className="grid gap-6">
              {blogPosts.map((post) => {
                const Icon = post.icon;
                return (
                  <Card key={post.title} className="p-4 bg-[#071426]/40 border-[#00D9FF]/10">
                    <div className="flex gap-4">
                      <div className="p-3 bg-[#020617]/50 rounded-lg flex items-center justify-center"><Icon className="w-6 h-6 text-[#00D9FF]" /></div>
                      <div>
                        <div className="text-sm text-[#00D9FF]">{post.category}</div>
                        <h4 className="font-bold text-lg">{post.title}</h4>
                        <p className="text-[#94A3B8] mt-2">{post.excerpt}</p>
                        <div className="flex items-center gap-4 text-sm text-[#94A3B8] mt-3">
                          <div className="flex items-center gap-1"><User className="w-4 h-4" />{post.author}</div>
                          <div className="flex items-center gap-1"><Calendar className="w-4 h-4" />{post.date}</div>
                          <div className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readTime}</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <aside className="space-y-6">
            <Card className="p-4 bg-[#071426]/40 border-[#00D9FF]/10">
              <h4 className="font-bold mb-3">Categories</h4>
              <div className="space-y-2">
                {categories.map((c) => (
                  <div key={c.name} className="flex justify-between text-sm text-[#94A3B8]">
                    <span>{c.name}</span>
                    <span>{c.count}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-[#071426]/40 border-[#00D9FF]/10">
              <h4 className="font-bold mb-3">Recent Posts</h4>
              <div className="space-y-3">
                {recentPosts.map((p) => (
                  <div key={p.title} className="text-sm text-[#94A3B8]">
                    <div className="font-medium text-[#F8FAFC]">{p.title}</div>
                    <div className="flex items-center gap-2 text-xs text-[#94A3B8]"><Calendar className="w-3 h-3" />{p.date}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-[#071426] to-[#020617] border-[#00D9FF]/20">
              <div className="inline-flex items-center p-2 rounded-md bg-[#00D9FF]/10 mb-3"><Zap className="w-5 h-5 text-[#00D9FF]" /></div>
              <h4 className="font-bold mb-2">Subscribe to Newsletter</h4>
              <p className="text-sm text-[#94A3B8] mb-3">Get the latest insights delivered to your inbox</p>
              <Input type="email" placeholder="Enter your email" className="mb-3 bg-[#020617] border-[#00D9FF]/20 text-[#F8FAFC]" />
              <Button className="w-full bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617]">Subscribe</Button>
            </Card>
          </aside>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-8 bg-[#071426]/60 border-[#00D9FF]/20">
            <h3 className="text-2xl font-bold mb-3">Ready to Transform Your Business?</h3>
            <p className="text-[#94A3B8] mb-6">Let's discuss how AI automation can drive growth for your business</p>
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-[#00D9FF] to-[#00F5C3] text-[#020617]">Get Started Today <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}

export default Blog;
