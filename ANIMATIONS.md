# 🎭 Animation Guide

Hướng dẫn chi tiết về animations trong portfolio website sử dụng Framer Motion.

## 🎨 Animation Philosophy

Portfolio này sử dụng animations để:
- **Enhance UX**: Cải thiện trải nghiệm người dùng
- **Guide Attention**: Hướng dẫn sự chú ý của người dùng
- **Create Delight**: Tạo cảm giác thú vị khi tương tác
- **Show Professionalism**: Thể hiện sự chuyên nghiệp

### Design Principles
- **Subtle & Smooth**: Animations không quá phô trương
- **Performance First**: Tối ưu cho hiệu suất
- **Accessible**: Respect `prefers-reduced-motion`
- **Meaningful**: Mỗi animation có mục đích rõ ràng

---

## 🏗️ Animation Architecture

### 1. Animation Variants Pattern

```typescript
// Container animation - điều khiển children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,    // Delay giữa các children
      delayChildren: 0.1,      // Delay trước khi bắt đầu
    },
  },
};

// Item animation - cho từng element
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};
```

### 2. Viewport Triggers

```typescript
// Animation khi element vào viewport
<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ 
    once: true,      // Chỉ animate 1 lần
    amount: 0.3      // Trigger khi 30% element visible
  }}
>
```

### 3. Hover & Interaction States

```typescript
// Hover animations
<motion.div
  whileHover={{ 
    scale: 1.05,
    y: -5,
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
  }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
```

---

## 🎯 Component-Specific Animations

### 1. Header Component

**Scroll-based Background Change**
```typescript
const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

// Conditional styling
className={`transition-all duration-300 ${
  isScrolled
    ? 'bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md'
    : 'bg-transparent'
}`}
```

**Navigation Slide-in**
```typescript
// Header slides down from top
<motion.header
  initial={{ y: -100 }}
  animate={{ y: 0 }}
  transition={{ duration: 0.6, ease: 'easeOut' }}
>

// Nav items stagger in
{navItems.map((item, index) => (
  <motion.button
    key={item.href}
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
  >
))}
```

**Mobile Menu Animation**
```typescript
// AnimatePresence for mount/unmount animations
<AnimatePresence>
  {isMobileMenuOpen && (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
    >
```

### 2. Hero Component

**Mouse Follower Effect**
```typescript
const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

useEffect(() => {
  const handleMouseMove = (e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };
  window.addEventListener('mousemove', handleMouseMove);
  return () => window.removeEventListener('mousemove', handleMouseMove);
}, []);

// Smooth following animation
<motion.div
  className="absolute w-96 h-96 bg-gradient-to-r from-primary/5 to-blue-400/5 rounded-full blur-3xl pointer-events-none"
  animate={{
    x: mousePosition.x - 192,
    y: mousePosition.y - 192,
  }}
  transition={{ type: 'spring', damping: 30, stiffness: 200 }}
/>
```

**Text Animation Sequence**
```typescript
// Status badge appears first
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>

// Main heading with stagger
<motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
>

// Underline animation
<motion.div
  initial={{ scaleX: 0 }}
  animate={{ scaleX: 1 }}
  transition={{ duration: 0.8, delay: 1.2 }}
  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-blue-400 origin-left"
/>
```

**Floating Icons Animation**
```typescript
const floatingIcons = [
  { Icon: Code, delay: 0, x: 100, y: 50 },
  { Icon: Database, delay: 0.5, x: -80, y: 80 },
  { Icon: Cloud, delay: 1, x: 120, y: -60 },
];

{floatingIcons.map(({ Icon, delay, x, y }, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: 1, 
      scale: 1,
      x: [0, x * 0.5, x],      // Keyframe animation
      y: [0, y * 0.5, y],
    }}
    transition={{ 
      duration: 2,
      delay: delay + 1,
      repeat: Infinity,         // Infinite loop
      repeatType: 'reverse',    // Reverse direction
      ease: 'easeInOut'
    }}
  >
))}
```

### 3. Skills Component

**Card Hover Effects**
```typescript
<motion.div
  variants={cardVariants}
  whileHover={{ y: -5, scale: 1.02 }}  // Lift and scale
  className="group"
>
  {/* Gradient border animation */}
  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${category.color}`} />
  
  {/* Hover overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
</motion.div>
```

**Skill Items Stagger**
```typescript
{category.skills.map((skill, skillIndex) => (
  <motion.div
    key={skill}
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ 
      duration: 0.4, 
      delay: categoryIndex * 0.1 + skillIndex * 0.05  // Cascading delay
    }}
    viewport={{ once: true }}
  >
))}
```

### 4. Projects Component

**Image Hover Effects**
```typescript
// Grayscale to color transition
<div className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" />

// Overlay with action buttons
<div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
  <motion.a
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="p-3 bg-white/20 backdrop-blur-sm rounded-full"
  >
```

**Card Lift Animation**
```typescript
<motion.div
  variants={cardVariants}
  whileHover={{ y: -5 }}  // Subtle lift
  className="group"
>
  <div className="hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
```

### 5. Education Component

**Timeline Animation**
```typescript
// Timeline dots animate based on status
<div className={`w-full h-full rounded-full ${
  item.status === 'current' ? 'bg-primary' : 'bg-slate-400 dark:bg-slate-600'
}`}></div>

// Content cards slide in from right
<motion.div
  variants={itemVariants}
  className="md:ml-16 bg-white dark:bg-slate-900/50 rounded-2xl"
>
```

**Achievement Items Cascade**
```typescript
{item.achievements.map((achievement, achievementIndex) => (
  <motion.div
    key={achievement}
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3, delay: achievementIndex * 0.05 }}
    viewport={{ once: true }}
  >
))}
```

### 6. Contact Component

**Form Field Focus Animation**
```typescript
// CSS focus styles with transitions
.focus\:ring-2:focus {
  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
  box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
}

className="transition-all focus:ring-2 focus:ring-primary focus:border-transparent"
```

**Contact Method Cards**
```typescript
<motion.a
  variants={itemVariants}
  whileHover={{ scale: 1.02, x: 5 }}  // Slide right on hover
  className="group"
>
  <div className="group-hover:text-primary transition-colors">
```

**CTA Section Background Animation**
```typescript
{/* Animated background blobs */}
<div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
<div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-20 -mb-20 blur-2xl"></div>
```

---

## 🎛️ Advanced Animation Techniques

### 1. Custom Easing Functions

```typescript
// Predefined easings
transition={{ ease: "easeOut" }}      // Slow end
transition={{ ease: "easeIn" }}       // Slow start  
transition={{ ease: "easeInOut" }}    // Slow start & end
transition={{ ease: "linear" }}       // Constant speed

// Custom cubic-bezier
transition={{ ease: [0.25, 0.1, 0.25, 1] }}

// Spring physics
transition={{ 
  type: "spring",
  damping: 30,
  stiffness: 200 
}}
```

### 2. Keyframe Animations

```typescript
// Multi-step animation
animate={{
  x: [0, 100, 0],           // Move right then back
  y: [0, -50, 0],           // Move up then back
  scale: [1, 1.2, 1],       // Scale up then back
  rotate: [0, 180, 360],    // Full rotation
}}
transition={{
  duration: 2,
  times: [0, 0.5, 1],       // Timing for each keyframe
  repeat: Infinity,
  repeatType: "reverse"
}}
```

### 3. Path Animations

```typescript
// SVG path drawing
<motion.path
  d="M 0 0 L 100 100"
  initial={{ pathLength: 0 }}
  animate={{ pathLength: 1 }}
  transition={{ duration: 2 }}
  stroke="currentColor"
  strokeWidth="2"
  fill="none"
/>
```

### 4. Layout Animations

```typescript
// Automatic layout animations
<motion.div layout>
  {items.map(item => (
    <motion.div
      key={item.id}
      layout                    // Animate position changes
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
  ))}
</motion.div>
```

### 5. Scroll-Triggered Animations

```typescript
// useScroll hook for scroll-based animations
import { useScroll, useTransform } from 'framer-motion';

const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

<motion.div style={{ y, opacity }}>
```

---

## 🎨 Custom Animation Components

### 1. Stagger Container

```typescript
// components/StaggerContainer.tsx
interface StaggerContainerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}

const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = 0.1,
  className = ""
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
```

### 2. Fade In Up Component

```typescript
// components/FadeInUp.tsx
interface FadeInUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

const FadeInUp: React.FC<FadeInUpProps> = ({
  children,
  delay = 0,
  duration = 0.6,
  className = ""
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration, delay }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
```

### 3. Hover Scale Component

```typescript
// components/HoverScale.tsx
interface HoverScaleProps {
  children: React.ReactNode;
  scale?: number;
  className?: string;
}

const HoverScale: React.FC<HoverScaleProps> = ({
  children,
  scale = 1.05,
  className = ""
}) => {
  return (
    <motion.div
      whileHover={{ scale }}
      whileTap={{ scale: scale * 0.95 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
```

---

## 🚀 Performance Optimization

### 1. Will-Change Property

```css
/* Optimize for animations */
.animate-element {
  will-change: transform, opacity;
}

/* Remove after animation */
.animate-element.animation-complete {
  will-change: auto;
}
```

### 2. Transform vs Position

```typescript
// ✅ Good - Use transform (GPU accelerated)
animate={{ x: 100, y: 50 }}

// ❌ Avoid - Use position properties (CPU intensive)
animate={{ left: 100, top: 50 }}
```

### 3. Reduce Motion Preference

```typescript
// Respect user preferences
const prefersReducedMotion = useReducedMotion();

<motion.div
  animate={prefersReducedMotion ? {} : { x: 100 }}
  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
>
```

### 4. Animation Cleanup

```typescript
// Cleanup animations on unmount
useEffect(() => {
  return () => {
    // Cancel any ongoing animations
  };
}, []);
```

---

## 🎭 Animation Timing Guide

### Duration Guidelines
- **Micro-interactions**: 0.1-0.2s (hover, click)
- **UI transitions**: 0.2-0.5s (modal, dropdown)
- **Page transitions**: 0.5-0.8s (route changes)
- **Attention-grabbing**: 0.8-1.2s (hero animations)
- **Ambient animations**: 2s+ (floating, breathing)

### Delay Patterns
```typescript
// Stagger children
staggerChildren: 0.1    // Fast stagger
staggerChildren: 0.2    // Medium stagger  
staggerChildren: 0.3    // Slow stagger

// Sequential delays
delay: index * 0.1      // Based on array index
delay: 0.2 + index * 0.05  // With base delay
```

### Easing Selection
- **easeOut**: UI appearing (buttons, cards)
- **easeIn**: UI disappearing (modals closing)
- **easeInOut**: Smooth transitions (page changes)
- **spring**: Playful interactions (bouncy buttons)

---

## 🐛 Common Animation Issues

### 1. Layout Shift
```typescript
// ❌ Causes layout shift
<motion.div animate={{ width: 200 }}>

// ✅ Use transform instead
<motion.div animate={{ scaleX: 2 }}>
```

### 2. Z-Index Issues
```typescript
// Ensure proper stacking
<motion.div
  style={{ zIndex: 10 }}
  animate={{ scale: 1.1 }}
>
```

### 3. Flickering on Mobile
```typescript
// Add transform3d for hardware acceleration
style={{
  transform: 'translate3d(0, 0, 0)',
  backfaceVisibility: 'hidden'
}}
```

### 4. Animation Not Triggering
```typescript
// Ensure unique keys for AnimatePresence
<AnimatePresence>
  {items.map(item => (
    <motion.div key={item.id}>  {/* Unique key required */}
  ))}
</AnimatePresence>
```

---

## 📚 Animation Resources

### Framer Motion Docs
- [Animation Controls](https://www.framer.com/motion/animation/)
- [Gestures](https://www.framer.com/motion/gestures/)
- [Layout Animations](https://www.framer.com/motion/layout-animations/)
- [Scroll Animations](https://www.framer.com/motion/scroll-animations/)

### Inspiration
- [UI Movement](https://uimovement.com)
- [Dribbble Animations](https://dribbble.com/tags/animation)
- [CodePen Animations](https://codepen.io/topics/animation)
- [Framer Motion Examples](https://www.framer.com/motion/examples/)

### Tools
- [Easings.net](https://easings.net) - Easing function reference
- [Cubic Bezier](https://cubic-bezier.com) - Custom easing generator
- [Lottie](https://lottiefiles.com) - Complex animations
- [Rive](https://rive.app) - Interactive animations