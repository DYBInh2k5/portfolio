# 🎨 Customization Guide

Hướng dẫn chi tiết cách customize portfolio theo nhu cầu cá nhân.

## 🔧 Thay đổi thông tin cá nhân

### 1. Thông tin cơ bản

**File: `src/components/Header.tsx`**
```typescript
// Thay đổi tên và logo
<span className="text-lg font-bold tracking-tight">Your Name</span>
```

**File: `src/components/Hero.tsx`**
```typescript
// Cập nhật thông tin hero section
<h1>
  Xin chào, tôi là{' '}
  <span className="text-gradient">Your Name</span>.{' '}
  <br />
  Tôi là{' '}
  <span className="relative">
    Your Role/Title
  </span>
</h1>

<p>
  Your professional description here...
</p>
```

### 2. Thông tin About

**File: `src/components/About.tsx`**
```typescript
// Personal summary
<p className="text-slate-600 dark:text-slate-400 leading-relaxed">
  Your personal introduction and background...
</p>

// Career goals
<p className="text-slate-600 dark:text-slate-400 leading-relaxed">
  Your career objectives and aspirations...
</p>

// Key strengths
const strengths = [
  'Your Skill 1',
  'Your Skill 2',
  'Your Skill 3',
  'Your Skill 4',
  'Your Skill 5',
  'Your Skill 6',
];

// Statistics
const stats = [
  { label: 'Projects Completed', value: 'XX+' },
  { label: 'Years Experience', value: 'X+' },
  { label: 'Technologies', value: 'XX+' },
];
```

### 3. Skills & Technologies

**File: `src/components/Skills.tsx`**
```typescript
const skillCategories = [
  {
    title: 'Frontend',
    icon: Code,
    skills: ['React', 'Vue.js', 'Angular', 'TypeScript', 'Next.js'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['Node.js', 'Python', 'Java', 'C#', 'PHP'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
    color: 'from-purple-500 to-violet-500',
  },
  {
    title: 'DevOps & Tools',
    icon: Wrench,
    skills: ['Docker', 'AWS', 'Git', 'CI/CD', 'Linux'],
    color: 'from-orange-500 to-red-500',
  },
];
```

### 4. Projects

**File: `src/components/Projects.tsx`**
```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Detailed description of your project, what it does, and the problems it solves.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/yourusername/project',
    demoUrl: 'https://yourproject.com',
    image: '/path/to/project-image.jpg',
    category: 'Web Application',
    icon: Code, // hoặc Database, Cloud, etc.
  },
  // Thêm projects khác...
];
```

### 5. Education & Certifications

**File: `src/components/Education.tsx`**
```typescript
const educationData = [
  {
    id: 1,
    degree: 'Your Degree Name',
    institution: 'Your University/School',
    period: 'Start Year — End Year',
    gpa: 'X.XX / 4.0', // Optional
    status: 'current' | 'completed',
    description: 'Description of your studies and focus areas.',
    coursework: [
      'Relevant Course 1',
      'Relevant Course 2',
      'Relevant Course 3',
    ],
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3',
    ]
  },
  // Thêm education entries khác...
];
```

### 6. Contact Information

**File: `src/components/Contact.tsx`**
```typescript
const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@yourusername',
    href: 'https://github.com/yourusername',
    color: 'from-gray-700 to-gray-900'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Your Name',
    href: 'https://linkedin.com/in/yourprofile',
    color: 'from-blue-600 to-blue-800'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+XX XXX XXX XXX',
    href: 'tel:+xxxxxxxxxxxx',
    color: 'from-green-500 to-emerald-600'
  }
];

// Location info
<p className="text-slate-600 dark:text-slate-400">
  Your City, Your Country
  <br />
  <span className="text-sm">Available for remote/hybrid work</span>
</p>
```

---

## 🎨 Thay đổi Design & Colors

### 1. Color Scheme

**File: `tailwind.config.ts`**
```typescript
colors: {
  primary: "#your-primary-color",        // Màu chính
  "background-light": "#your-bg-light",  // Background sáng
  "background-dark": "#your-bg-dark",    // Background tối
}
```

**Ví dụ color schemes khác:**
```typescript
// Blue theme
primary: "#3b82f6"

// Green theme  
primary: "#10b981"

// Purple theme
primary: "#8b5cf6"

// Orange theme
primary: "#f59e0b"
```

### 2. Typography

**File: `tailwind.config.ts`**
```typescript
fontFamily: {
  display: ["Your-Font", "sans-serif"],
}
```

**File: `src/app/globals.css`**
```css
@import url('https://fonts.googleapis.com/css2?family=Your-Font:wght@300;400;500;600;700;800;900&display=swap');

body {
  font-family: 'Your-Font', sans-serif;
}
```

### 3. Custom Animations

**File: `tailwind.config.ts`**
```typescript
animation: {
  "your-animation": "yourKeyframe 2s ease-in-out infinite",
},
keyframes: {
  yourKeyframe: {
    "0%": { transform: "scale(1)" },
    "50%": { transform: "scale(1.1)" },
    "100%": { transform: "scale(1)" },
  },
}
```

### 4. Spacing & Layout

**File: `tailwind.config.ts`**
```typescript
extend: {
  spacing: {
    '18': '4.5rem',
    '88': '22rem',
  },
  maxWidth: {
    'custom': '1400px', // Thay đổi max-width container
  }
}
```

---

## 🖼️ Thêm Images & Media

### 1. Profile Image

**File: `src/components/About.tsx`**
```typescript
// Thay thế placeholder bằng image thật
<div className="aspect-square max-w-md mx-auto bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative group">
  <Image
    src="/path/to/your-photo.jpg"
    alt="Your Name"
    fill
    className="object-cover"
  />
</div>
```

### 2. Project Images

**File: `src/components/Projects.tsx`**
```typescript
// Thêm images cho projects
<div className="h-56 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
  <Image
    src="/path/to/project-screenshot.jpg"
    alt="Project Name"
    fill
    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
  />
</div>
```

### 3. Background Images

**File: `src/components/Hero.tsx`**
```typescript
// Thêm background image
<div 
  className="absolute inset-0 bg-cover bg-center opacity-10"
  style={{
    backgroundImage: "url('/path/to/background.jpg')"
  }}
/>
```

---

## 📱 Responsive Customization

### 1. Mobile-specific Changes

```typescript
// Ẩn trên mobile, hiện trên desktop
className="hidden md:block"

// Hiện trên mobile, ẩn trên desktop  
className="block md:hidden"

// Responsive text sizes
className="text-sm md:text-base lg:text-lg"

// Responsive spacing
className="p-4 md:p-6 lg:p-8"
```

### 2. Grid Layouts

```typescript
// Responsive grid
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"

// Responsive flex
className="flex flex-col md:flex-row gap-4"
```

---

## 🎭 Animation Customization

### 1. Timing & Delays

```typescript
// Thay đổi duration
transition={{ duration: 1.2 }} // Chậm hơn
transition={{ duration: 0.3 }} // Nhanh hơn

// Thay đổi delay
transition={{ delay: 0.5 }}

// Stagger children
transition={{ staggerChildren: 0.3 }}
```

### 2. Easing Functions

```typescript
transition={{ 
  duration: 0.6, 
  ease: "easeOut" // hoặc "easeIn", "easeInOut", "linear"
}}

// Custom cubic-bezier
transition={{ 
  duration: 0.6, 
  ease: [0.25, 0.1, 0.25, 1] 
}}
```

### 3. Custom Variants

```typescript
const customVariants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    rotate: -10 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotate: 0,
    transition: { 
      duration: 0.8,
      ease: "backOut" 
    }
  }
};
```

---

## 🔗 Adding New Sections

### 1. Tạo Component mới

```typescript
// src/components/NewSection.tsx
'use client';

import { motion } from 'framer-motion';

const NewSection = () => {
  return (
    <section id="new-section" className="py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-8">New Section</h2>
          {/* Your content here */}
        </motion.div>
      </div>
    </section>
  );
};

export default NewSection;
```

### 2. Thêm vào Navigation

**File: `src/components/Header.tsx`**
```typescript
const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#new-section', label: 'New Section' }, // Thêm dòng này
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];
```

### 3. Import vào Page

**File: `src/app/page.tsx`**
```typescript
import NewSection from '@/components/NewSection';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <NewSection /> {/* Thêm component mới */}
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
```

---

## 🌐 SEO & Meta Tags

**File: `src/app/layout.tsx`**
```typescript
export const metadata: Metadata = {
  title: "Your Name - Your Title",
  description: "Your professional description for search engines",
  keywords: ["your", "relevant", "keywords"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name - Portfolio",
    description: "Your OG description",
    type: "website",
    url: "https://yourwebsite.com",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Your Name Portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name - Portfolio",
    description: "Your Twitter description",
    images: ["/twitter-image.jpg"]
  }
};
```

---

## 📊 Analytics & Tracking

### 1. Google Analytics

**File: `src/app/layout.tsx`**
```typescript
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 2. Event Tracking

```typescript
// Track button clicks
const handleProjectClick = (projectName: string) => {
  gtag('event', 'project_view', {
    project_name: projectName,
  });
};

// Track form submissions
const handleFormSubmit = () => {
  gtag('event', 'contact_form_submit');
};
```

---

## 🚀 Performance Optimization

### 1. Image Optimization

```typescript
import Image from 'next/image';

<Image
  src="/your-image.jpg"
  alt="Description"
  width={600}
  height={400}
  priority // For above-the-fold images
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### 2. Code Splitting

```typescript
import dynamic from 'next/dynamic';

// Lazy load heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>
});
```

### 3. Font Optimization

```typescript
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});
```

---

## 🔒 Environment Variables

**File: `.env.local`**
```bash
NEXT_PUBLIC_SITE_URL=https://yourwebsite.com
NEXT_PUBLIC_GA_ID=your-ga-id
EMAIL_SERVICE_API_KEY=your-email-api-key
```

**Usage:**
```typescript
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const gaId = process.env.NEXT_PUBLIC_GA_ID;
```