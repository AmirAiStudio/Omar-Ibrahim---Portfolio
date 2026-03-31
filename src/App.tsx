/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  User, 
  Code, 
  Award, 
  Mail, 
  Linkedin, 
  ChevronRight, 
  ExternalLink, 
  Menu, 
  X, 
  CheckCircle2, 
  Layout, 
  Zap, 
  Users, 
  TrendingUp,
  BarChart3,
  Settings,
  MessageSquare,
  Search,
  Globe,
  Monitor,
  Cpu,
  Database,
  Smartphone,
  ArrowRight,
  Headset,
  PhoneCall,
  LifeBuoy,
  Network
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 text-center md:text-left">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-3xl md:text-4xl font-bold mb-4", light ? "text-white" : "text-slate-900")}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn("text-lg max-w-2xl", light ? "text-slate-300" : "text-slate-600")}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight text-slate-900">
          Omar <span className="text-emerald-600">Ibrahim.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-slate-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                className="w-full py-3 bg-slate-900 text-white text-center rounded-xl font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
    {/* Background Accents */}
    <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-3xl opacity-50 -z-10" />
    <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-slate-50 rounded-full blur-3xl opacity-50 -z-10" />

    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-600 text-xs font-bold tracking-wider uppercase rounded-full mb-6">
              Available for New Opportunities
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Omar Ibrahim <br />
              <span className="text-emerald-600">Ahmed</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-medium mb-4">
              Customer Service & Operations Leader
            </p>
            <p className="text-lg text-slate-500 max-w-xl mb-10 leading-relaxed">
              Building high-performing teams and scalable customer operations. 
              Specializing in BPO, SaaS Support, Training, and Quality Assurance.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a 
                href="#experience" 
                className="group w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
              >
                View Experience
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-semibold hover:bg-slate-50 transition-all"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 relative"
        >
          <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center p-12">
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="text-emerald-500"
              >
                <Headset size={160} strokeWidth={1} />
              </motion.div>
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-12 h-12 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute bottom-10 right-10 w-20 h-20 bg-emerald-400/30 rounded-full blur-2xl animate-pulse delay-700" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-white/10 rounded-full scale-110" />
            </div>
          </div>
          {/* Floating Stats Card */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute -bottom-6 -right-6 md:right-0 glass p-6 rounded-2xl shadow-xl z-20 max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <TrendingUp size={20} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Efficiency</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">+40%</p>
            <p className="text-xs text-slate-500">Operational improvement in recent projects</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading subtitle="A results-driven leader with a passion for operational excellence.">
            About Me
          </SectionHeading>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              With over 4 years of dedicated experience in the BPO and SaaS sectors, I have cultivated a deep understanding of what it takes to build and scale high-performing customer operations.
            </p>
            <p>
              As the Co-founder of <span className="font-semibold text-slate-900">Connect Squad</span>, I've been at the forefront of building BPO infrastructures from the ground up, managing SDR and support teams, and implementing robust CRM systems like HubSpot and Zapier.
            </p>
            <p>
              My expertise lies in training, quality assurance, and operational leadership. I focus on performance improvement, automation, and team scaling to ensure that every customer interaction adds value and drives growth.
            </p>
          </div>
          
          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <p className="text-3xl font-bold text-emerald-600 mb-1">4+</p>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Years Experience</p>
            </div>
            <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <p className="text-3xl font-bold text-emerald-600 mb-1">15+</p>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Teams Scaled</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-slate-900 rounded-3xl flex flex-col items-center justify-center p-8 text-white shadow-lg hover:bg-slate-800 transition-colors">
              <PhoneCall size={64} strokeWidth={1} className="mb-4 text-emerald-400" />
              <p className="text-sm font-bold text-center uppercase tracking-widest opacity-60">24/7 Support</p>
            </div>
            <div className="aspect-square bg-emerald-600 rounded-3xl flex items-center justify-center p-8 text-white shadow-lg">
              <Zap size={48} />
            </div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="aspect-square bg-slate-100 rounded-3xl flex items-center justify-center p-8 text-slate-900 shadow-inner border border-slate-200">
              <Users size={48} className="text-emerald-600" />
            </div>
            <div className="aspect-[4/5] bg-emerald-50 rounded-3xl flex flex-col items-center justify-center p-8 text-emerald-600 border border-emerald-100 shadow-lg hover:bg-emerald-100 transition-colors">
              <Network size={64} strokeWidth={1} className="mb-4" />
              <p className="text-sm font-bold text-center uppercase tracking-widest opacity-60">Global Ops</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Experience = () => {
  const experiences = [
    {
      title: "Project Manager",
      company: "Virtual Worker Now",
      period: "2025 – Present",
      description: "Leading daily operations and removing blockers for high-growth teams.",
      highlights: [
        "Task management & team coordination across multiple time zones",
        "Workflow optimization using Monday.com to increase throughput",
        "Strategic planning and resource allocation"
      ],
      icon: <Layout className="text-emerald-600" />
    },
    {
      title: "Executive Director & Co-Founder",
      company: "Connect Squad",
      period: "2024 – 2025",
      description: "Built and scaled a BPO company from scratch, focusing on SDR and support operations.",
      highlights: [
        "Managed SDR & support teams for international clients",
        "Implemented CRM systems (HubSpot, Zapier) for seamless lead flow",
        "Created SOPs, playbooks, and automation workflows"
      ],
      icon: <Briefcase className="text-emerald-600" />
    },
    {
      title: "Trainer & QA Specialist",
      company: "InTouch CX (Noom)",
      period: "2023 – 2024",
      description: "Focused on training delivery and maintaining high quality standards for Noom support.",
      highlights: [
        "Training delivery & onboarding for new support agents",
        "Quality audits & coaching sessions to improve CSAT",
        "Product guidance and technical support expertise"
      ],
      icon: <Award className="text-slate-600" />
    },
    {
      title: "Career Progression Roles",
      company: "Teleperformance",
      period: "2021 – 2024",
      description: "Rapid advancement from agent to leadership roles within a global BPO leader.",
      highlights: [
        "Coaching and performance management for frontline staff",
        "QA and operations management for large-scale campaigns",
        "Consistent top-performer awards for quality and efficiency"
      ],
      icon: <TrendingUp className="text-green-600" />
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="A timeline of professional growth and impactful leadership.">
          Professional Experience
        </SectionHeading>

        <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                {exp.icon}
              </div>

              {/* Content */}
              <div className="w-[calc(100%-4rem)] md:w-[45%] p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                    <p className="text-emerald-600 font-medium">{exp.company}</p>
                  </div>
                  <span className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-bold rounded-full border border-slate-100 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-slate-600 mb-4">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-500">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: "Operations & Leadership",
      skills: [
        { name: "Customer Support Operations", level: 95 },
        { name: "Team Leadership", level: 90 },
        { name: "KPI Management", level: 85 },
        { name: "Performance Improvement", level: 88 }
      ],
      icon: <Users className="text-emerald-600" />
    },
    {
      title: "Quality & Training",
      skills: [
        { name: "Quality Assurance", level: 92 },
        { name: "Training & Coaching", level: 90 },
        { name: "Onboarding Strategy", level: 85 },
        { name: "SOP Development", level: 94 }
      ],
      icon: <Award className="text-slate-600" />
    },
    {
      title: "Tech & Automation",
      skills: [
        { name: "CRM Systems (HubSpot)", level: 88 },
        { name: "Workflow Automation", level: 82 },
        { name: "SaaS Support", level: 90 },
        { name: "Data Analysis (Power BI)", level: 75 }
      ],
      icon: <Zap className="text-emerald-600" />
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading light subtitle="A comprehensive toolkit for modern operational leadership.">
          Core Expertise
        </SectionHeading>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 transition-all"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="p-3 bg-slate-700 rounded-2xl">
                  {group.icon}
                </div>
                <h3 className="text-xl font-bold">{group.title}</h3>
              </div>
              <div className="space-y-6">
                {group.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2 text-sm font-medium">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-emerald-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Tools = () => {
  const tools = [
    { name: "HubSpot", icon: <Database size={24} /> },
    { name: "Zapier", icon: <Zap size={24} /> },
    { name: "Slack", icon: <MessageSquare size={24} /> },
    { name: "Trello", icon: <Layout size={24} /> },
    { name: "Power BI", icon: <BarChart3 size={24} /> },
    { name: "Shopify", icon: <Globe size={24} /> },
    { name: "WordPress", icon: <Monitor size={24} /> },
    { name: "ChatGPT", icon: <Cpu size={24} /> },
    { name: "Monday.com", icon: <Settings size={24} /> },
    { name: "G-Suite", icon: <Search size={24} /> }
  ];

  return (
    <section className="py-20 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-12">
          Tools & Technologies I Master
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
          {tools.map((tool, i) => (
            <div key={i} className="flex flex-col items-center gap-2 group cursor-default">
              <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all">
                {tool.icon}
              </div>
              <span className="text-xs font-bold text-slate-500">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Achievements = () => {
  const stats = [
    { label: "Remote Agents Managed", value: "15+", icon: <Users /> },
    { label: "Efficiency Increase", value: "40%", icon: <TrendingUp /> },
    { label: "SOPs Designed", value: "50+", icon: <Layout /> },
    { label: "CSAT Score Avg", value: "98%", icon: <Award /> }
  ];

  return (
    <section id="achievements" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading subtitle="Quantifiable impact and operational milestones.">
          Key Achievements
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                {stat.icon}
              </div>
              <p className="text-4xl font-bold text-slate-900 mb-2">{stat.value}</p>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 md:p-12 bg-slate-900 rounded-[40px] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/20 rounded-full blur-3xl" />
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Operational Impact</h3>
              <ul className="space-y-4">
                {[
                  "Built and managed remote teams of 15+ agents for global SaaS clients",
                  "Designed scalable SOPs and automation systems reducing manual work by 30%",
                  "Led outbound SaaS sales support operations with 20% conversion increase",
                  "Improved overall operational efficiency through HubSpot & Zapier integration"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden md:block">
              <div className="glass p-6 rounded-3xl border-slate-700">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Performance Dashboard</span>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                </div>
                <div className="space-y-6">
                  {[
                    { label: "Team Productivity", val: 92 },
                    { label: "Response Time", val: 98 },
                    { label: "Quality Score", val: 95 }
                  ].map((bar, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-2">
                        <span>{bar.label}</span>
                        <span>{bar.val}%</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${bar.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <SectionHeading subtitle="Let’s build something impactful together. I'm always open to discussing new projects or leadership opportunities.">
              Get In Touch
            </SectionHeading>
            
            <div className="space-y-8 mt-12">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email Me</p>
                  <p className="text-lg font-semibold text-slate-900">omar.ibrahim@example.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">LinkedIn</p>
                  <a href="#" className="text-lg font-semibold text-slate-900 hover:text-emerald-600 transition-colors">
                    linkedin.com/in/omaribrahim
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-emerald-600 rounded-3xl text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <h4 className="text-xl font-bold mb-2">Looking for a leader?</h4>
              <p className="text-emerald-100 mb-6">I'm currently available for full-time roles or strategic consulting.</p>
              <a href="#" className="inline-flex items-center gap-2 font-bold hover:gap-3 transition-all">
                Download Resume <ArrowRight size={20} />
              </a>
            </div>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-2xl shadow-slate-200 border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  placeholder="john@company.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                <textarea 
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold text-white transition-all flex items-center justify-center gap-2",
                  isSuccess ? "bg-green-500" : "bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200"
                )}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 size={20} />
                    Message Sent!
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-slate-500 text-sm">
        © {new Date().getFullYear()} Omar Ibrahim Ahmed. All rights reserved.
      </p>
      <div className="flex items-center gap-8">
        <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">LinkedIn</a>
        <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Twitter</a>
        <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">Resume</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Tools />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
