import { motion } from "motion/react";
import { useState } from "react";
import profileImage from "../../assets/pro.jpg";
import habeshaGoImg from "../../assets/habeshaGoImg.jpg";
import greenPillImg from "../../assets/greenPillImg.jpg";
import leadTrackingImg from "../../assets/leadTrackingImg.png";
import aiChatImg from "../../assets/aiChatImg.jpg";
import realEstateErpImg from "../../assets/realEstateErpImg.jpg";
import golangShopImg from "../../assets/golangShopImg.jpg";
import {
  Home,
  Briefcase,
  FolderKanban,
  FileText,
  Users,
  DollarSign,
  BookOpen,
  Mail,
  Github,
  Linkedin,
  Heart,
  ArrowRight,
  Code,
  Smartphone,
  TrendingUp,
  Palette,
  Database,
  Cloud,
  GraduationCap,
  Award,
  Calendar
} from "lucide-react";

export function ModernPortfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeTab, setActiveTab] = useState("education");

  const navItems = [
    { id: "home", label: "HOME", icon: <Home className="size-5" /> },
    {
      id: "services",
      label: "FEATURES",
      icon: <Briefcase className="size-5" />,
    },
    {
      id: "portfolio",
      label: "PORTFOLIO",
      icon: <FolderKanban className="size-5" />,
    },
    { id: "resume", label: "RESUME", icon: <FileText className="size-5" /> },
    { id: "blog", label: "BLOG", icon: <BookOpen className="size-5" /> },
    { id: "contacts", label: "CONTACTS", icon: <Mail className="size-5" /> },
  ];

  const services = [
    {
      icon: <TrendingUp className="size-8" />,
      title: "Business Strategy",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <Smartphone className="size-8" />,
      title: "App Development",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <Code className="size-8" />,
      title: "Web Development",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <Palette className="size-8" />,
      title: "UI/UX Design",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <Database className="size-8" />,
      title: "Database Management",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    },
    {
      icon: <Cloud className="size-8" />,
      title: "Cloud Solutions",
      description: "I throw myself down among the tall grass by the stream as I lie close to the earth."
    }
  ];

const portfolioItems = [
  {
    title: "HabeshaGo Unified Transport Service",
    subtitle: "Transport & Logistics Management Platform",
    image: habeshaGoImg,
    likes: "1.2k",
    url: "https://habesha-go-v2.vercel.app/",
    technologies: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "GreenPill LMS",
    subtitle: "Learning Management System",
    image: greenPillImg,
    likes: "980",
    url: "https://lms-mini-app-ir5c-git-main-daniel-kumilachews-projects.vercel.app/",
    technologies: ["React", "Prisma", "PostgreSQL"],
  },
  {
    title: "Real Estate Lead Tracking System",
    subtitle: "CRM Dashboard + Odoo Integration",
    image: leadTrackingImg,
    likes: "1.4k",
    url: "https://real-estate-leadtracking-landingpage-1.onrender.com",
    technologies: ["React", "Odoo", "REST API"],
  },
  {
    title: "AI Integrated ChatApp",
    subtitle: "AI-Powered Communication Platform",
    image: aiChatImg,
    likes: "1.1k",
    url: "https://ai-integrated-chat-app-6.onrender.com",
    technologies: ["React", "OpenAI", "Socket.IO"],
  },
  {
    title: "Real Estate Properties AD ERP",
    subtitle: "Property & ERP Management Solution",
    image: realEstateErpImg,
    likes: "1.6k",
    url: "https://drive.google.com/file/d/1rjPWZajirdUXSh2OfSmsAjAsBdercqvf/view?usp=sharing",
    technologies: ["Odoo", "ERP", "PostgreSQL"],
  },
  {
    title: "GoLang E-Commerce Platform",
    subtitle: "React + Go + Neon PostgreSQL",
    image: golangShopImg,
    likes: "850",
    url: "https://your-demo-link.com/ecommerce",
    technologies: ["Go", "React", "Neon"],
  },
];

  const education = [
    {
      degree: "Bachelor of Science in Software Engineering",
      institution: "Debre Birhan University",
      period: "2021 - 2026",
      description:
        "Graduated with a CGPA of 3.77/4.00. Developed strong foundations in software engineering, system design, database systems, machine learning, web development, mobile application development, networking, operating systems, distributed systems, and software project management. Completed multiple real-world full-stack software projects throughout academic studies.",
    },
  ];

  const experience = [
    {
      role: "Full Stack Software Developer",
      company: "Personal & Academic Projects",
      period: "2023 - Present",
      description:
        "Designed and developed scalable web applications using React, JavaScript, TypeScript, Node.js, Express, PostgreSQL, MongoDB, Tailwind CSS, FastAPI, and REST APIs. Built complete systems including Learning Management Systems (LMS), AI-powered chat applications, transport management platforms, CRM systems, ERP solutions, and portfolio platforms.",
    },
    {
      role: "Software Engineering Student Researcher",
      company: "Debre Birhan University",
      period: "2021 - 2026",
      description:
        "Worked on software engineering projects involving system analysis and design, database modeling, machine learning, software testing, cloud deployment, UI/UX design, and modern software development practices. Collaborated on academic projects and gained practical experience through project-based learning.",
    },
  ];
  const technicalSkills = [
    {
      category: "Frontend Development",
      skills: [
        { name: "React", level: 90 },
        { name: "JavaScript", level: 88 },
        { name: "TypeScript", level: 80 },
        { name: "Next.js", level: 78 },
        { name: "Tailwind CSS", level: 92 },
      ],
    },
    {
      category: "Backend Development",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "FastAPI", level: 80 },
      ],
    },
    {
      category: "Database & Cloud",
      skills: [
        { name: "PostgreSQL", level: 85 },
        { name: "MongoDB", level: 82 },
        { name: "Prisma ORM", level: 80 },
        { name: "Vercel", level: 85 },
        { name: "Render", level: 82 },
      ],
    },
    {
      category: "Enterprise & ERP",
      skills: [
        { name: "Odoo ERP", level: 82 },
        { name: "CRM Systems", level: 80 },
        { name: "Business Automation", level: 75 },
      ],
    },
  ];

  const achievements = [
    {
      title: "Software Engineering Graduate",
      description:
        "Graduated from Debre Birhan University with a CGPA of 3.77/4.00.",
    },
    {
      title: "6+ Full Stack Projects",
      description:
        "Successfully developed and deployed multiple full-stack applications including LMS, ERP, CRM, AI Chat Applications, and Transport Platforms.",
    },
    {
      title: "Machine Learning Developer",
      description:
        "Built a Loan Approval Prediction system using FastAPI, Machine Learning, and React.",
    },
    {
      title: "ERP Solution Developer",
      description:
        "Developed business solutions and ERP workflows using Odoo and PostgreSQL.",
    },
    {
      title: "Continuous Learner",
      description:
        "Actively learning advanced software engineering concepts, cloud technologies, and enterprise application development.",
    },
  ];
  const blogPosts = [
    {
      title: "How I Built My Full Stack Portfolio",
      excerpt:
        "A breakdown of how I designed and developed my portfolio using React, Tailwind CSS, and Framer Motion.",
      date: "June 2026",
      readTime: "5 min read",
      category: "Frontend",
    },
    {
      title: "My MERN Stack Learning Journey",
      excerpt:
        "From zero to building real-world applications with MongoDB, Express, React, and Node.js.",
      date: "May 2026",
      readTime: "7 min read",
      category: "Backend",
    },
    {
      title: "Deploying Full Stack Apps on Render & Vercel",
      excerpt:
        "Step-by-step guide on deploying modern web apps with CI/CD mindset.",
      date: "April 2026",
      readTime: "6 min read",
      category: "DevOps",
    },
    {
      title: "Lessons I Learned as a Software Engineering Student",
      excerpt:
        "Mistakes, improvements, and mindset shifts that shaped my developer journey.",
      date: "March 2026",
      readTime: "4 min read",
      category: "Career",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#0D0D0D] text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col py-8 z-50">
        {/* Profile */}
        <div className="flex flex-col items-center mb-10">
          <div className="size-30 rounded-full overflow-hidden border-2 border-[#FF0066] p-1">
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-3 px-4">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSection(item.id)}
              whileHover={{ x: 5 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeSection === item.id
                  ? "bg-[#FF0066]/10 text-[#FF0066]"
                  : "text-gray-400 hover:text-white hover:bg-[#222]"
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium tracking-wide">
                {item.label}
              </span>
            </motion.a>
          ))}
        </nav>
      </aside>

      {/* Social Media Bar - Right Side */}
      <aside className="fixed right-0 top-1/2 -translate-y-1/2 flex flex-col gap-4 bg-[#FF0066] px-3 py-6 rounded-l-lg z-50">
        <motion.a
          whileHover={{ scale: 1.2 }}
          href="
https://github.com/Danny2706"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-gray-200"
        >
          <Github className="size-5" />
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.2 }}
          href="
https://www.linkedin.com/in/daniel
kumilachew-22275b2a8/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-gray-200"
        >
          <Linkedin className="size-5" />
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.2 }}
          href="https://mail.google.com/mail/?view=cm&fs=1&to=danikume27@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Mail className="w-5 h-5" />
        </motion.a>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center relative overflow-hidden"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 opacity-40" />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920')",
              filter: "blur(3px)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center px-6"
          >
            <h1 className="text-7xl md:text-8xl font-bold mb-6 tracking-tight">
              DANIEL
              <br />
              KUMILACHEW
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              I am a{" "}
              <span className="text-[#FF0066] font-semibold">
                Full Stack Software Engineer
              </span>
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-[#FF0066] text-white font-medium rounded-md hover:bg-[#E6005C] transition"
            >
              HIRE ME
            </motion.button>
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="services" className="min-h-screen py-20 px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto"
          >
            <div className="text-center mb-16">
              <p className="text-[#FF0066] text-sm font-semibold tracking-wider mb-2">
                SERVICES
              </p>
              <h2 className="text-5xl font-bold">What I Do</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-[#1A1A1A] p-8 rounded-lg border border-[#2A2A2A] hover:border-[#FF0066] transition-all group"
                >
                  <div className="text-[#FF0066] mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="text-[#FF0066] flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowRight className="size-5" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Portfolio Section */}
        <section
          id="portfolio"
          className="min-h-screen py-20 px-6 md:px-12 bg-[#0A0A0A]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto"
          >
            <div className="text-center mb-16">
              <p className="text-[#FF0066] text-sm font-semibold tracking-wider mb-2">
                PORTFOLIO
              </p>
              <h2 className="text-5xl font-bold">My Portfolio</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioItems.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-[#1A1A1A] rounded-xl overflow-hidden border border-[#2A2A2A] hover:border-[#FF0066] transition-all group block"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2">
                      <Heart className="size-4 text-[#FF0066]" />
                      <span className="text-sm">{item.likes}</span>
                    </div>

                    <div className="absolute bottom-4 left-4">
                      <span className="bg-[#FF0066] px-3 py-1 rounded-md text-xs font-semibold">
                        View Project
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[#FF0066] transition">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4">
                      {item.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-md bg-[#FF0066]/10 text-[#FF0066]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Resume Section */}
        <section id="resume" className="min-h-screen py-20 px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto"
          >
            <div className="text-center mb-16">
              <p className="text-[#FF0066] text-sm font-semibold tracking-wider mb-2">
                RESUME
              </p>
              <h2 className="text-5xl font-bold">My Resume</h2>
            </div>

            {/* Tab Navigation */}
            <div className="flex justify-center gap-8 mb-12 border-b border-[#2A2A2A]">
              {["education", "skills", "experience", "achievements"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 text-sm font-semibold tracking-wider uppercase transition ${
                      activeTab === tab
                        ? "text-[#FF0066] border-b-2 border-[#FF0066]"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>

            {/* Tab Content */}
            {activeTab === "education" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <GraduationCap className="size-6 text-[#FF0066]" />
                    Education Quality
                  </h3>
                  {education.map((edu, index) => (
                    <motion.div
                      key={edu.degree}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="mb-8 relative pl-8 border-l-2 border-[#2A2A2A]"
                    >
                      <div className="absolute -left-2 top-0 size-4 rounded-full bg-[#FF0066]" />
                      <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#2A2A2A]">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-xl font-bold">{edu.degree}</h4>
                          <span className="bg-[#FF0066]/10 text-[#FF0066] px-3 py-1 rounded text-sm">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-[#FF0066] mb-3">{edu.institution}</p>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <Briefcase className="size-6 text-[#FF0066]" />
                    Job Experience
                  </h3>
                  {experience.map((exp, index) => (
                    <motion.div
                      key={exp.role}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="mb-8 relative pl-8 border-l-2 border-[#2A2A2A]"
                    >
                      <div className="absolute -left-2 top-0 size-4 rounded-full bg-[#FF0066]" />
                      <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#2A2A2A]">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-xl font-bold">{exp.role}</h4>
                          <span className="bg-[#FF0066]/10 text-[#FF0066] px-3 py-1 rounded text-sm">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-[#FF0066] mb-3">{exp.company}</p>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "skills" && (
              <div className="grid md:grid-cols-2 gap-8">
                {technicalSkills.map((group) => (
                  <div
                    key={group.category}
                    className="bg-[#1A1A1A] p-6 rounded-xl border border-[#2A2A2A]"
                  >
                    <h3 className="text-xl font-bold mb-6 text-[#FF0066]">
                      {group.category}
                    </h3>
                    ```
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="mb-5">
                        <div className="flex justify-between mb-2">
                          <span>{skill.name}</span>
                          <span>{skill.level}%</span>
                        </div>

                        <div className="w-full bg-[#2A2A2A] rounded-full h-2">
                          <div
                            className="bg-[#FF0066] h-2 rounded-full"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
                ```
              </div>
            )}

            {activeTab === "experience" && (
              <div className="space-y-8">
                {[
                  {
                    title: "Full Stack Developer",
                    company: "Personal & Freelance Projects",
                    period: "2023 - Present",
                    description:
                      "Developed and deployed full-stack applications using React, Node.js, PostgreSQL, MongoDB, FastAPI, and Tailwind CSS. Built scalable and responsive solutions for real-world use cases.",
                  },
                  {
                    title: "Lead Developer - HabeshaGo Transport Platform",
                    company: "Academic & Personal Project",
                    period: "2025",
                    description:
                      "Designed and developed a transport and logistics management platform with modern UI, route management, booking workflows, and database integration.",
                  },
                  {
                    title: "LMS Developer - GreenPill LMS",
                    company: "Academic Project",
                    period: "2025",
                    description:
                      "Built a Learning Management System featuring authentication, course management, quizzes, dashboards, and progress tracking using React and PostgreSQL.",
                  },
                  {
                    title: "ERP & CRM Developer",
                    company: "Real Estate Solutions",
                    period: "2024 - 2025",
                    description:
                      "Worked on ERP and CRM solutions using Odoo, PostgreSQL, and REST APIs to automate business workflows, lead tracking, and property management processes.",
                  },
                  {
                    title: "Machine Learning Developer",
                    company: "Loan Approval Prediction Project",
                    period: "2025",
                    description:
                      "Developed and deployed a machine learning model for loan approval prediction using Python, Scikit-Learn, FastAPI, and React.",
                  },
                ].map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l-2 border-[#2A2A2A]"
                  >
                    <div className="absolute -left-2 top-2 size-4 rounded-full bg-[#FF0066]" />

                    <div className="bg-[#1A1A1A] p-6 rounded-xl border border-[#2A2A2A] hover:border-[#FF0066] transition-all">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-3">
                        <h3 className="text-xl font-bold">{exp.title}</h3>

                        <span className="bg-[#FF0066]/10 text-[#FF0066] px-3 py-1 rounded text-sm">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-[#FF0066] mb-3 font-medium">
                        {exp.company}
                      </p>

                      <p className="text-gray-400 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "achievements" && (
              <div className="grid md:grid-cols-2 gap-6">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#1A1A1A] p-6 rounded-xl border border-[#2A2A2A]"
                  >
                    <Award className="size-8 text-[#FF0066] mb-4" />
                    ```
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                ))}
                ```
              </div>
            )}
          </motion.div>
        </section>
        {activeSection === "blog" && (
          <section
            id="blog"
            className="min-h-screen py-20 px-6 md:px-12 bg-[#0A0A0A]"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-7xl mx-auto"
            >
              <div className="text-center mb-16">
                <p className="text-[#FF0066] text-sm font-semibold tracking-wider mb-2">
                  BLOG
                </p>
                <h2 className="text-5xl font-bold">Latest Articles</h2>
                <p className="text-gray-400 mt-4">
                  Thoughts, tutorials, and lessons from my development journey
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post, index) => (
                  <motion.div
                    key={post.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="bg-[#1A1A1A] p-6 rounded-xl border border-[#2A2A2A] hover:border-[#FF0066] transition-all cursor-pointer"
                  >
                    {/* Category */}
                    <span className="text-xs px-3 py-1 rounded-full bg-[#FF0066]/10 text-[#FF0066]">
                      {post.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-xl font-bold mt-4 mb-3 group-hover:text-[#FF0066]">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>

                    {/* Read More */}
                    <div className="mt-5 flex items-center gap-2 text-[#FF0066] text-sm font-medium">
                      Read More <ArrowRight className="size-4" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        )}

        {/* Contacts Section */}
        <section
          id="contacts"
          className="min-h-screen py-20 px-6 md:px-12 bg-[#0A0A0A] flex items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center w-full"
          >
            <div className="mb-16">
              <p className="text-[#FF0066] text-sm font-semibold tracking-wider mb-2">
                CONTACT
              </p>
              <h2 className="text-5xl font-bold mb-6">Let's Work Together</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>
            </div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://mail.google.com/mail/?view=cm&fs=1&to=danikume27@gmail.com"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#FF0066] text-white font-medium rounded-md hover:bg-[#E6005C] transition text-lg"
            >
              <Mail className="size-5" />
              Get In Touch
            </motion.a>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
