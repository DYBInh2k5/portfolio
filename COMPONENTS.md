# 📦 Components Documentation

Tài liệu chi tiết về cấu trúc và components trong portfolio của **Võ Duy Bình**.

## 🏗️ Cấu trúc hiện tại

### **Single-page Application**
Portfolio sử dụng **single-page approach** với tất cả sections trong `src/app/page.tsx`:
- Header, Hero, About, Skills, Projects, Education, Contact, Footer
- Smooth scrolling navigation giữa các sections
- Framer Motion animations cho mỗi section

### **Multi-page Support**
- **Trang chủ**: `/` (single-page với tất cả sections)
- **Trang Projects**: `/projects` (dedicated projects page)

## 📁 File Structure

```
src/
├── app/
│   ├── page.tsx              # 🏠 Trang chủ (main portfolio)
│   ├── layout.tsx            # 🎨 Root layout + metadata
│   ├── globals.css           # 🎨 Global styles + animations
│   └── projects/
│       ├── page.tsx          # 📁 Trang "Tất Cả Dự Án"
│       └── layout.tsx        # 📁 Projects metadata
└── components/
    └── ProjectDataNotice.tsx # 📢 Component thông báo
```

## 🎯 Main Page Components (page.tsx)

### 1. **Header Section**
```typescript
// Fixed header với navigation
- Logo: "Bình.dev" với terminal icon
- Navigation: Home, About, Skills, Projects, Education, Contact
- Resume button với download animation
- Active section highlighting với layout animation
- Responsive: Desktop navigation (mobile menu chưa implement)
```

**Tính năng:**
- ✅ Sticky header với backdrop blur
- ✅ Smooth scrolling navigation  
- ✅ Active link highlighting
- ❌ Mobile hamburger menu (chưa có)

### 2. **Hero Section (#home)**
```typescript
// Animated landing với mouse effects
- Greeting: "Hi, I'm Bình"
- Tagline: "I turn coffee into innovative solutions"
- Description: Multi-talented Tech Professional
- CTA buttons: "Explore My Work", "Get In Touch"
- Mouse follower effects
- Floating icons animation
```

**Animations:**
- Stagger text animation với delays
- Mouse position tracking
- Floating icons với infinite loop
- Text shimmer effects

### 3. **About Section (#about)**
```typescript
// Profile và thông tin cá nhân
- Profile image: ✅ /images/profile.jpg (đã kích hoạt)
- Personal summary: Tiếng Việt
- Career goals và aspirations
- Location: Ho Chi Minh City, Vietnam 🇻🇳
- Role: Multi-talented Tech Professional
```

**Thông tin cá nhân:**
- **Tên**: Võ Duy Bình
- **Vai trò**: Multi-talented Tech Professional  
- **Kinh nghiệm**: 3+ năm Full Stack Development, AI/ML, Digital Marketing
- **Mục tiêu**: 5 sản phẩm thành công + 100K followers (2026)

### 4. **Skills Section (#skills)**
```typescript
// 4 categories với hover effects
Categories:
1. Frontend: React, Next.js, Vue.js, Angular, TypeScript, Tailwind CSS
2. Backend: Node.js, Python, Java, Go, Django, FastAPI  
3. Mobile & AI: React Native, Flutter, TensorFlow, PyTorch, OpenAI, LangChain
4. Marketing & Design: SEO/SEM, Social Media, Adobe Suite, Content Creation, Analytics
```

**Tính năng:**
- Hover effects trên cards (y: -5, scale: 1.02)
- Skill tags với hover animations
- Material Symbols icons
- Responsive grid layout

### 5. **Projects Section (#projects)**
```typescript
// 2 dự án nổi bật + link "Xem Tất Cả"
Projects hiển thị:
1. AI Content Generator Pro (AI/ML)
2. Social Growth Suite (Automation)

Link: "Xem Tất Cả Dự Án" → /projects
```

**Dự án mẫu:**
- **AI Content Generator Pro**: AI-powered social media content tool
- **Social Growth Suite**: Social media automation suite
- Tech stack badges với colors
- Hover overlays với action buttons
- GitHub links: https://github.com/DYBInh2k5

### 6. **Education Section (#education)**
```typescript
// Timeline học vấn với 3 entries
Education:
1. Đại học Hoa Sen (2021-2025) - Khoa CNTT - Status: Primary
2. Full Stack Development (2022-2024) - Self-taught - Status: Completed  
3. AI/ML & Digital Marketing (2023-Present) - Continuous Learning
```

**Timeline features:**
- Vertical timeline với dots
- Status indicators (primary/completed)
- Achievements và coursework lists
- Responsive cards

### 7. **Contact Section (#contact)**
```typescript
// Email + 5 social media platforms
Contact info:
- Email chính: binhvo20055@gmail.com (large display)
- Email trường: binh.vd01500@sinhvien.hoasen.edu.vn (smaller)

Social Media (5 platforms):
1. GitHub: https://github.com/DYBInh2k5
2. LinkedIn: https://www.linkedin.com/in/bình-võ-duy-5a9891308/
3. Facebook: https://www.facebook.com/binhdzkosai18cm
4. GitLab: https://gitlab.com/DYBInh2k5
5. Email: binhvo20055@gmail.com
```

**Tính năng:**
- Hover effects với scale + rotate
- External links mở tab mới
- SVG icons cho GitHub, LinkedIn, Facebook
- Material Symbols cho email, GitLab

### 8. **Footer**
```typescript
// Simple footer với branding
- Logo: "Bình.dev" với rotating terminal icon
- Copyright: "© 2026 Võ Duy Bình Portfolio. Built with ❤️, ☕ and lots of 💻"
- Navigation: "Back to top", "Privacy"
```

## 📁 Projects Page (/projects)

### **Dedicated Projects Page**
```typescript
// Trang riêng cho tất cả dự án
Features:
- Filter system: All, AI/ML, Web App, Automation, Mobile
- Grid responsive: 1-2-3 columns
- 4 dự án mẫu với đầy đủ thông tin
- Status badges: Completed, In Progress, Planning
- Tech stack tags với truncation
- Features list (5 items per project)
- Action buttons: Source, Demo
```

**Projects mẫu:**
1. **AI Content Generator Pro** (AI/ML, Completed)
2. **Social Growth Suite** (Automation, In Progress)  
3. **E-commerce Analytics Pro** (Web App, Completed)
4. **AI Video Script Studio** (AI/ML, Planning)

## 🎨 Animation System

### **Framer Motion Patterns**
```typescript
// Container animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

// Item animations  
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};
```

### **Animation Types**
- **Viewport triggers**: `whileInView` với `viewport={{ once: true }}`
- **Hover effects**: Scale, translate, color changes
- **Stagger animations**: Sequential reveals
- **Infinite loops**: Rotating icons, floating elements
- **Mouse tracking**: Cursor followers, parallax

## 🎨 Styling System

### **Tailwind CSS CDN**
```javascript
// Inline config trong layout.tsx
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#135bec",           // Xanh dương chính
        "background-light": "#f6f6f8",  // Background sáng  
        "background-dark": "#0a0f1a",   // Background tối
        "card-dark": "#111827"          // Card tối
      }
    }
  }
}
```

### **Custom CSS Classes**
```css
/* globals.css */
.text-shimmer          # Gradient text animation
.hover-lift           # Lift effect on hover
.hover-glow           # Glow effect on hover  
.hover-tilt           # 3D tilt effect
.particles            # Background particles
.cursor-trail         # Mouse follower
```

## 📱 Responsive Design

### **Breakpoints**
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### **Mobile Considerations**
- ✅ Grid layouts responsive
- ✅ Text sizes scale properly
- ✅ Touch-friendly button sizes
- ❌ Mobile menu chưa implement
- ✅ Hover effects work on touch

## 🔧 Technical Details

### **Performance**
- ✅ Next.js Image optimization
- ✅ Lazy loading với `whileInView`
- ✅ Code splitting tự động
- ✅ Tailwind CSS purging
- ✅ Framer Motion optimizations

### **SEO**
- ✅ Semantic HTML structure
- ✅ Meta tags đầy đủ
- ✅ Open Graph tags
- ✅ Alt text cho images
- ✅ Structured data ready

### **Accessibility**
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Color contrast compliance

## 🚀 Development Workflow

### **Adding New Sections**
1. Thêm vào `page.tsx` trong main content
2. Cập nhật navigation array
3. Thêm scroll target ID
4. Implement animations với Framer Motion

### **Customizing Content**
1. **Personal info**: Cập nhật trong từng section
2. **Colors**: Sửa trong Tailwind config
3. **Animations**: Modify variants objects
4. **Images**: Thêm vào `/public/images/`

---

**📊 Component Status: 95% Complete**
- ✅ All core components implemented
- ✅ Animations working smoothly  
- ✅ Responsive design functional
- 🔄 Mobile menu cần thêm
- 🔄 Project data cần cập nhật thật

### 1. Header.tsx
**Mục đích**: Navigation bar cố định với menu responsive

**Props**: Không có props
**State**: 
- `isScrolled`: Theo dõi scroll để thay đổi background
- `isMobileMenuOpen`: Điều khiển mobile menu

**Tính năng**:
- Sticky header với backdrop blur effect
- Smooth scrolling navigation
- Mobile hamburger menu
- Active link highlighting
- Logo với terminal icon

**Customization**:
```typescript
// Thay đổi navigation items
const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  // Thêm items mới...
];
```

---

### 2. Hero.tsx
**Mục đích**: Landing section với animation ấn tượng

**State**:
- `mousePosition`: Theo dõi vị trí chuột cho parallax effect

**Tính năng**:
- Animated text với stagger effect
- Mouse follower background
- Floating icons animation
- Interactive code preview
- Statistics counter
- CTA buttons với hover effects

**Animation Timeline**:
1. Status badge (0s)
2. Main heading (0.2s)
3. Description (0.4s)
4. CTA buttons (0.6s)
5. Hero card (0.8s)
6. Floating icons (1s+)

**Customization**:
```typescript
// Thay đổi thông tin cá nhân
const personalInfo = {
  name: 'Your Name',
  role: 'Your Role',
  description: 'Your description...'
};
```

---

### 3. About.tsx
**Mục đích**: Giới thiệu chi tiết về bản thân

**Sections**:
- Profile image placeholder
- Personal summary
- Career goals
- Key strengths
- Statistics

**Animation Pattern**:
- Container với staggerChildren
- Items animate từ dưới lên (y: 20 → 0)
- Viewport trigger với `whileInView`

**Customization**:
```typescript
// Cập nhật strengths
const strengths = [
  'System Architecture',
  'API Design',
  // Thêm strengths mới...
];
```

---

### 4. Skills.tsx
**Mục đích**: Showcase kỹ năng theo categories

**Data Structure**:
```typescript
interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
  color: string; // Tailwind gradient classes
}
```

**Categories**:
- Frontend
- Backend  
- Database
- Tools & Technologies

**Animation**:
- Card hover effects (y: -5, scale: 1.02)
- Skill items animate với delay
- Gradient borders và glow effects

**Customization**:
```typescript
// Thêm category mới
{
  title: 'Mobile Development',
  icon: Smartphone,
  skills: ['React Native', 'Flutter', 'Swift'],
  color: 'from-pink-500 to-rose-500',
}
```

---

### 5. Projects.tsx
**Mục đích**: Showcase các dự án nổi bật

**Project Structure**:
```typescript
interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  category: string;
  icon: LucideIcon;
}
```

**Features**:
- Grid layout responsive
- Hover overlay với action buttons
- Tech stack badges
- Category badges
- Grayscale to color transition

**Customization**:
```typescript
// Thêm project mới
{
  id: 5,
  title: 'Your Project',
  description: 'Project description...',
  techStack: ['React', 'Node.js'],
  githubUrl: 'https://github.com/...',
  demoUrl: 'https://demo.com',
  category: 'Web App',
  icon: Globe,
}
```

---

### 6. Education.tsx
**Mục đích**: Timeline học vấn và chứng chỉ

**Education Structure**:
```typescript
interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  status: 'current' | 'completed';
  description: string;
  coursework: string[];
  achievements?: string[];
}
```

**Layout**:
- Timeline với vertical line
- Status indicators (current/completed)
- Expandable coursework và achievements
- Responsive cards

**Customization**:
```typescript
// Thêm education entry
{
  id: 4,
  degree: 'Your Degree',
  institution: 'Your School',
  period: '2020 — 2024',
  status: 'completed',
  // ...
}
```

---

### 7. Contact.tsx
**Mục đích**: Form liên hệ và thông tin contact

**Form State**:
```typescript
interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
```

**Contact Methods**:
- Email
- GitHub
- LinkedIn
- Phone

**Features**:
- Controlled form inputs
- Validation (required fields)
- Hover effects trên contact cards
- CTA section với gradient background

**Customization**:
```typescript
// Cập nhật contact info
const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  // ...
];
```

---

### 8. Footer.tsx
**Mục đích**: Footer với social links và navigation

**Features**:
- Social media links
- Footer navigation
- Back-to-top button
- Copyright information
- Mobile responsive layout

**Social Links**:
- GitHub
- LinkedIn
- Email

**Customization**:
```typescript
// Thêm social link
{
  icon: Twitter,
  href: 'https://twitter.com/username',
  label: 'Twitter'
}
```

---

## 🎨 Animation Patterns

### 1. Container Animations
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};
```

### 2. Item Animations
```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};
```

### 3. Hover Effects
```typescript
whileHover={{ 
  scale: 1.05, 
  y: -5,
  boxShadow: '0 20px 40px rgba(19, 91, 236, 0.3)' 
}}
```

### 4. Viewport Triggers
```typescript
whileInView="visible"
viewport={{ once: true, amount: 0.3 }}
```

---

## 🔧 Best Practices

### 1. Performance
- Sử dụng `viewport={{ once: true }}` để animation chỉ chạy 1 lần
- Lazy load animations với `whileInView`
- Optimize re-renders với `useCallback` cho event handlers

### 2. Accessibility
- Proper semantic HTML (nav, section, header, footer)
- ARIA labels cho interactive elements
- Focus management cho mobile menu
- Alt text cho images

### 3. Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Scalable typography

### 4. Code Organization
- One component per file
- Consistent naming conventions
- Reusable animation variants
- Type-safe props với TypeScript

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 767px) {
  /* Mobile styles */
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablet styles */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Desktop styles */
}
```

---

## 🎯 Component Dependencies

```
Header.tsx
├── lucide-react (Terminal, Download, Menu, X)
├── framer-motion
└── useState, useEffect

Hero.tsx  
├── lucide-react (ArrowRight, Code, Database, Cloud)
├── framer-motion
└── useState, useEffect

About.tsx
├── lucide-react (User, Target, Heart)
└── framer-motion

Skills.tsx
├── lucide-react (Code, Database, Cloud, Wrench)
└── framer-motion

Projects.tsx
├── lucide-react (ExternalLink, Github, Code, Database, Cloud)
└── framer-motion

Education.tsx
├── lucide-react (GraduationCap, Award, BookOpen, Calendar)
└── framer-motion

Contact.tsx
├── lucide-react (Mail, Github, Linkedin, Send, MapPin, Phone)
├── framer-motion
└── useState

Footer.tsx
├── lucide-react (ArrowUp, Github, Linkedin, Mail, Heart)
└── framer-motion
```