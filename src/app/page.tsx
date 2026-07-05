'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { featuredProjects } from '@/data/projects';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'services', 'testimonials', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <>
      {/* Animated Background Particles */}
      <div className="particles">
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${10 + i * 10}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Cursor Trail */}
      <motion.div
        className="cursor-trail"
        animate={{
          x: mousePosition.x - 10,
          y: mousePosition.y - 10,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
        }}
      />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md"
      >
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <span className="material-symbols-outlined text-white text-xl">Sleep</span>
            </motion.div>
            <span className="text-lg font-bold tracking-tight text-shimmer">Bình.dev</span>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-6">
            {['home', 'about', 'skills', 'projects', 'services', 'testimonials', 'contact'].map((item, index) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                onClick={() => scrollToSection(`#${item}`)}
                className={`text-sm font-medium transition-colors relative ${
                  activeSection === item
                    ? 'text-primary'
                    : 'text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
                {activeSection === item && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 p-2"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <span className="material-symbols-outlined text-slate-700 dark:text-slate-300">menu</span>
          </button>
          
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.button
              className="bg-primary hover:bg-primary/90 text-white text-xs font-bold h-9 px-4 rounded-lg transition-all flex items-center gap-2 hover-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="material-symbols-outlined text-sm"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                download
              </motion.span>
              <span>Resume</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.header>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-16 inset-x-0 z-40 border-b border-slate-200 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur md:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-4">
            {['home', 'about', 'skills', 'projects', 'services', 'testimonials', 'education', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(`#${item}`)}
                className={`text-left text-sm font-medium ${activeSection === item ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-6 pt-16">
        {/* Hero Section */}
        <section className="min-h-[calc(100vh-64px)] flex flex-col md:flex-row items-center gap-12 py-12 md:py-24" id="home">
          <motion.div
            className="flex-1 space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="space-y-4">
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider animate-pulse-glow"
              >
                <motion.span
                  className="w-2 h-2 bg-primary rounded-full mr-2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Chuyên gia Công nghệ Đa năng
              </motion.div>
              
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900 dark:text-white"
              >
                Xin chào, tôi là{' '}
                <motion.span
                  className="text-primary"
                  animate={{ 
                    textShadow: [
                      "0 0 20px rgba(19, 91, 236, 0.5)",
                      "0 0 40px rgba(19, 91, 236, 0.8)",
                      "0 0 20px rgba(19, 91, 236, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Bình
                </motion.span>
                .{' '}
                <motion.span
                  className="block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  Tôi biến{' '}
                  <span className="text-shimmer">ý tưởng thành giải pháp</span>.
                </motion.span>
              </motion.h1>
              
              <motion.p
                variants={itemVariants}
                className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed"
              >
                Tôi là Võ Duy Bình, chuyên phát triển web, trí tuệ nhân tạo, ứng dụng di động và chiến lược Digital Marketing. Với hơn 3 năm kinh nghiệm, tôi xây dựng sản phẩm có giá trị, hiệu quả và dễ mở rộng.
              </motion.p>
            </div>
            
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => scrollToSection('#projects')}
                className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-lg flex items-center justify-center transition-all shadow-lg shadow-primary/20 hover-glow"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Xem Dự Án Của Tôi
                </motion.span>
              </motion.button>
              
              <motion.button
                onClick={() => scrollToSection('#contact')}
                className="border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold h-12 px-8 rounded-lg flex items-center justify-center transition-all hover-lift"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Liên Hệ Ngay
              </motion.button>
            </motion.div>
          </motion.div>
          
          <motion.div
            className="flex-1 w-full max-w-md hidden md:block"
            variants={floatingVariants}
            animate="animate"
          >
            <div className="relative group">
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur-2xl opacity-10 group-hover:opacity-20 transition duration-1000"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="relative bg-slate-200 dark:bg-card-dark aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-2xl hover-tilt"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="absolute inset-0 bg-primary/10 backdrop-none group-hover:backdrop-blur-[2px] transition-all"
                  animate={{ opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <Image
                  src="/images/projects/ai-content-generator.svg"
                  alt="Minh họa dự án của Võ Duy Bình"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="about"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <motion.div
              className="md:col-span-4"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-4">Về Tôi</h2>
              <motion.div
                className="h-1 w-20 bg-primary rounded-full mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              
              {/* Profile Image */}
              <motion.div
                className="relative w-64 h-64 mx-auto mb-8"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl group">
                  {/* Profile Image - Now Active! */}
                  <Image
                    src="/images/profile.jpg"
                    alt="Võ Duy Bình"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    priority
                  />
                  
                  {/* Overlay effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                {/* Floating elements around image */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400/20 rounded-full"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
                <motion.div
                  className="absolute top-1/2 -left-6 w-4 h-4 bg-green-400/20 rounded-full"
                  animate={{ x: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                />
              </motion.div>
            </motion.div>
            
            <motion.div
              className="md:col-span-8"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  Tôi là Võ Duy Bình, một Multi-talented Tech Professional với đam mê biến ý tưởng thành hiện thực thông qua công nghệ. Với hơn 3 năm kinh nghiệm trong Full Stack Development, AI/ML, và Digital Marketing, tôi chuyên tạo ra những giải pháp sáng tạo và có tác động thực tế.
                </motion.p>
                
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  Mục tiêu của tôi là phát triển 5 sản phẩm thành công và xây dựng cộng đồng 100K followers vào năm 2026. Tôi luôn sẵn sàng hợp tác trong các dự án Open Source, Startup và những ý tưởng đột phá. Fun fact: Tôi có thể code 12 giờ liên tục nếu có đủ cà phê! ☕
                </motion.p>
                
                <motion.div
                  className="grid grid-cols-2 gap-4 pt-4"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05, x: 5 }}
                  >
                    <motion.span
                      className="material-symbols-outlined text-primary"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                      location_on
                    </motion.span>
                    <span className="text-sm font-medium">Ho Chi Minh City, Vietnam 🇻🇳</span>
                  </motion.div>
                  
                  <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05, x: 5 }}
                  >
                    <motion.span
                      className="material-symbols-outlined text-primary"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      school
                    </motion.span>
                    <span className="text-sm font-medium">Multi-talented Tech Professional</span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="skills"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16">
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              Chuyên Môn Kỹ Thuật
            </motion.h2>
            <motion.div
              className="h-1 w-20 bg-primary rounded-full mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            <motion.p
              className="text-slate-600 dark:text-slate-400"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Tổng quan về các công cụ và công nghệ tôi sử dụng để biến ý tưởng thành hiện thực.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'layers',
                title: 'Frontend',
                skills: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
                delay: 0
              },
              {
                icon: 'dns',
                title: 'Backend',
                skills: ['Node.js', 'Python', 'Java', 'Go', 'Django', 'FastAPI'],
                delay: 0.1
              },
              {
                icon: 'smartphone',
                title: 'Mobile & AI',
                skills: ['React Native', 'Flutter', 'TensorFlow', 'PyTorch', 'OpenAI', 'LangChain'],
                delay: 0.2
              },
              {
                icon: 'campaign',
                title: 'Marketing & Design',
                skills: ['SEO/SEM', 'Social Media', 'Adobe Suite', 'Content Creation', 'Analytics'],
                delay: 0.3
              }
            ].map((category, index) => (
              <motion.div
                key={category.title}
                className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-card-dark hover:border-primary/50 transition-all group hover-lift"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: category.delay, duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="material-symbols-outlined text-primary">{category.icon}</span>
                </motion.div>
                
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-medium"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: category.delay + skillIndex * 0.1 }}
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(19, 91, 236, 0.1)' }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="projects"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-end justify-between mb-16">
            <div>
              <motion.h2
                className="text-3xl font-bold mb-4"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                Dự Án Nổi Bật
              </motion.h2>
              <motion.div
                className="h-1 w-20 bg-primary rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
            
            <Link href="/projects">
              <motion.span
                className="text-sm font-bold text-primary flex items-center gap-1 hover:underline cursor-pointer"
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                Xem Tất Cả Dự Án
                <motion.span
                  className="material-symbols-outlined text-sm"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  arrow_outward
                </motion.span>
              </motion.span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-card-dark hover:shadow-2xl hover:shadow-primary/5 transition-all hover-lift"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="h-64 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} mix-blend-overlay`}
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="absolute inset-0">
                    <Image
                      src={`/images/projects/${project.id === 1 ? 'ai-content-generator' : project.id === 2 ? 'social-growth-suite' : project.id === 3 ? 'ecommerce-analytics' : 'ai-video-script-studio'}.svg`}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + techIndex * 0.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center gap-6">
                    <motion.a
                      className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 3 }}
                    >
                      <span className="material-symbols-outlined text-lg">code</span> Source
                    </motion.a>
                    <motion.a
                      className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors"
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, x: 3 }}
                    >
                      <span className="material-symbols-outlined text-lg">open_in_new</span> Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="education"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16">
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              Học Vấn & Chứng Chỉ
            </motion.h2>
            <motion.div
              className="h-1 w-20 bg-primary rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>
          
          <div className="space-y-12 relative timeline-line pb-4">
            {[
              {
                title: 'Đại học Hoa Sen',
                institution: 'Khoa Công nghệ Thông tin',
                period: '2021 — 2025',
                status: 'primary',
                achievements: [
                  'Chuyên ngành: Kỹ thuật Phần mềm',
                  'GPA: 3.8/4.0 - Học bổng xuất sắc',
                  'Thành viên tích cực CLB Lập trình',
                  'Tham gia nhiều dự án thực tế với doanh nghiệp'
                ],
                delay: 0
              },
              {
                title: 'Full Stack Development Certification',
                institution: 'Multiple Online Platforms & Self-taught',
                period: '2022 — 2024',
                status: 'completed',
                description: '3+ năm kinh nghiệm thực tế trong phát triển ứng dụng web và mobile, từ frontend đến backend, database và deployment.',
                delay: 0.2
              },
              {
                title: 'AI/ML & Digital Marketing',
                institution: 'Continuous Learning & Practice',
                period: '2023 — Present',
                status: 'completed',
                description: 'Chuyên sâu về Machine Learning, Deep Learning, OpenAI integration và Digital Marketing strategies cho business growth.',
                delay: 0.4
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="relative pl-10 group"
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay, duration: 0.6 }}
              >
                <motion.div
                  className={`section-dot ${
                    item.status === 'primary' 
                      ? 'bg-primary ring-4 ring-primary/20' 
                      : 'bg-slate-300 dark:bg-slate-700'
                  } border-background-light dark:border-background-dark`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: item.delay + 0.2, type: "spring" }}
                  whileHover={{ scale: 1.2 }}
                />
                
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div>
                    <motion.h3
                      className="text-xl font-bold group-hover:text-primary transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {item.title}
                    </motion.h3>
                    <p className="text-primary font-semibold text-sm">{item.institution}</p>
                    
                    {item.achievements && (
                      <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 text-sm max-w-2xl list-disc list-inside">
                        {item.achievements.map((achievement, achIndex) => (
                          <motion.li
                            key={achievement}
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: item.delay + achIndex * 0.1 }}
                          >
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    )}
                    
                    {item.description && (
                      <motion.p
                        className="mt-4 text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-2xl"
                        initial={{ y: 10, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: item.delay + 0.3 }}
                      >
                        {item.description}
                      </motion.p>
                    )}
                  </div>
                  
                  <motion.span
                    className="text-xs font-bold bg-slate-100 dark:bg-slate-800 px-4 py-1.5 rounded-full text-slate-500 whitespace-nowrap"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: item.delay + 0.4, type: "spring" }}
                  >
                    {item.period}
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Services Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="services"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16">
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              Dịch Vụ Tôi Cung Cấp
            </motion.h2>
            <motion.div
              className="h-1 w-20 bg-primary rounded-full mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Xây dựng Website & Landing Page',
                description: 'Thiết kế và phát triển web hiện đại, tối ưu trải nghiệm người dùng và hiệu suất.',
                icon: 'web'
              },
              {
                title: 'Tự động hóa & AI Workflow',
                description: 'Tích hợp chatbot, nội dung AI, quy trình tự động và các giải pháp thông minh cho doanh nghiệp.',
                icon: 'smart_toy'
              },
              {
                title: 'Digital Marketing & Growth',
                description: 'Tối ưu nội dung, chiến dịch tiếp cận khách hàng và tăng trưởng thương hiệu kỹ thuật số.',
                icon: 'trending_up'
              }
            ].map((service) => (
              <motion.div
                key={service.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-card-dark p-8 shadow-sm hover:shadow-lg transition-all"
                whileHover={{ y: -6, scale: 1.01 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary">{service.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Testimonials Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="testimonials"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16">
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              Khách Hàng & Đồng Hành
            </motion.h2>
            <motion.div
              className="h-1 w-20 bg-primary rounded-full mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                quote: 'Võ Duy Bình luôn mang đến giải pháp sáng tạo và thực tế, giúp ý tưởng của chúng tôi trở thành sản phẩm có giá trị ngay từ lần đầu.',
                name: 'Khách hàng doanh nghiệp',
                role: 'Founder, Startup'
              },
              {
                quote: 'Từ thiết kế đến triển khai, mọi thứ đều rõ ràng, chuyên nghiệp và đúng nhu cầu. Đây là người làm việc rất tận tâm.',
                name: 'Đối tác kỹ thuật',
                role: 'Product Lead'
              }
            ].map((item) => (
              <motion.div
                key={item.name}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-card-dark p-8"
              >
                <p className="text-slate-600 dark:text-slate-400 italic leading-relaxed mb-6">“{item.quote}”</p>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          className="py-24 border-t border-slate-200 dark:border-slate-800"
          id="contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-3xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <motion.h2
                className="text-4xl font-black"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                Hãy cùng xây dựng{' '}
                <span className="text-shimmer">điều tuyệt vời</span>!
              </motion.h2>
              
              <motion.p
                className="text-lg text-slate-600 dark:text-slate-400"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Tôi luôn sẵn sàng thảo luận về các dự án mới, ý tưởng sáng tạo, hoặc cơ hội hợp tác. Liên hệ với tôi qua bất kỳ nền tảng nào dưới đây! Open for: Freelance Projects | Collaborations | Speaking Opportunities
              </motion.p>
            </div>
            
            <div className="flex flex-col items-center gap-8">
              <div className="space-y-4 text-center">
                <motion.a
                  className="block text-2xl md:text-4xl font-bold text-primary hover:text-primary/80 transition-all underline underline-offset-[12px] decoration-2 decoration-primary/30 hover:decoration-primary"
                  href="mailto:binhvo20055@gmail.com"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                >
                  binhvo20055@gmail.com
                </motion.a>
                
                <motion.a
                  className="block text-lg font-medium text-slate-600 dark:text-slate-400 hover:text-primary transition-all"
                  href="mailto:binh.vd01500@sinhvien.hoasen.edu.vn"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                >
                  binh.vd01500@sinhvien.hoasen.edu.vn
                </motion.a>
              </div>
              
              <div className="flex gap-6">
                {[
                  { 
                    icon: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12', 
                    href: 'https://github.com/DYBInh2k5',
                    label: 'GitHub',
                    delay: 0 
                  },
                  { 
                    icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z', 
                    href: 'https://www.linkedin.com/in/b%C3%ACnh-v%C3%B5-duy-5a9891308/',
                    label: 'LinkedIn',
                    delay: 0.1 
                  },
                  { 
                    icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
                    href: 'https://www.facebook.com/binhdzkosai18cm',
                    label: 'Facebook',
                    delay: 0.2 
                  },
                  { 
                    icon: 'M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.25-.61v-7.56c0-.24.09-.47.25-.61L12 .39l10.65 5.61c.16.14.25.37.25.61v7.56c0 .24-.09.47-.25.61zM12 2.27L2.7 6.69v6.62L12 19.73l9.3-6.42V6.69L12 2.27z',
                    href: 'https://gitlab.com/DYBInh2k5',
                    label: 'GitLab',
                    delay: 0.3 
                  },
                  { 
                    material: 'email', 
                    href: 'mailto:binhvo20055@gmail.com',
                    label: 'Email',
                    delay: 0.4 
                  }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    className="w-14 h-14 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-lg hover:shadow-primary/20 hover-glow"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: social.delay + 0.4 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social.material ? (
                      <span className="material-symbols-outlined text-2xl">{social.material}</span>
                    ) : (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d={social.icon} />
                      </svg>
                    )}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <motion.footer
        className="py-12 border-t border-slate-200 dark:border-slate-800 mt-12 bg-white dark:bg-card-dark/30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div
            className="flex items-center gap-2"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="w-6 h-6 bg-slate-300 dark:bg-slate-700 rounded-md flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <span className="material-symbols-outlined text-white text-xs">Code</span>
            </motion.div>
            <span className="text-sm font-bold text-slate-500">Bình.dev</span>
          </motion.div>
          
          <motion.p
            className="text-slate-500 text-sm"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            © 2026 Võ Duy Bình Portfolio. Built with ❤️, ☕ and lots of 💻 Đẹp trai số 1 thế giới 
          </motion.p>
          
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <motion.button
              onClick={() => scrollToSection('#home')}
              className="hover:text-primary transition-colors"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              Back to top
            </motion.button>
            <motion.a
              className="hover:text-primary transition-colors"
              href="mailto:binhvo20055@gmail.com"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              Liên hệ
            </motion.a>
          </div>
        </div>
      </motion.footer>
    </>
  );
}