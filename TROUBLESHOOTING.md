# 🔧 Troubleshooting Guide

Hướng dẫn giải quyết các vấn đề thường gặp khi phát triển và deploy portfolio.

## 🚨 Common Issues & Solutions

### 1. Build Errors

#### TypeScript Errors
```bash
# Error: Type errors found
Error: Type 'string | undefined' is not assignable to type 'string'

# Solution: Add type guards
const email = process.env.NEXT_PUBLIC_EMAIL;
if (!email) throw new Error('Email not configured');
```

#### Missing Dependencies
```bash
# Error: Module not found
Error: Cannot resolve module 'framer-motion'

# Solution: Install missing packages
npm install framer-motion lucide-react
```

#### Import Path Issues
```bash
# Error: Module not found
Error: Cannot resolve '@/components/Header'

# Solution: Check tsconfig.json paths
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 2. Styling Issues

#### Tailwind Classes Not Working
```bash
# Issue: Classes not applying
className="bg-primary text-white"  // Not working

# Solution 1: Check tailwind.config.ts content paths
content: [
  "./src/**/*.{js,ts,jsx,tsx,mdx}",
]

# Solution 2: Restart dev server
npm run dev

# Solution 3: Clear Next.js cache
rm -rf .next
npm run dev
```

#### Dark Mode Not Working
```typescript
// Issue: Dark mode classes not applying
<html lang="vi" className="dark">  // Static dark mode

// Solution: Dynamic dark mode
'use client';
import { useEffect, useState } from 'react';

const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  const isDark = localStorage.getItem('darkMode') === 'true';
  setDarkMode(isDark);
  document.documentElement.classList.toggle('dark', isDark);
}, []);
```

#### CSS Conflicts
```css
/* Issue: Styles being overridden */
.my-component {
  color: red !important;  /* Avoid !important */
}

/* Solution: Use more specific selectors */
.portfolio .my-component {
  color: red;
}

/* Or use Tailwind's arbitrary values */
className="text-[#ff0000]"
```

### 3. Animation Issues

#### Animations Not Triggering
```typescript
// Issue: whileInView not working
<motion.div whileInView={{ opacity: 1 }}>

// Solution: Add initial state and viewport config
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, amount: 0.3 }}
>
```

#### Performance Issues
```typescript
// Issue: Janky animations
animate={{ left: 100 }}  // Causes reflow

// Solution: Use transform properties
animate={{ x: 100 }}     // GPU accelerated
```

#### AnimatePresence Not Working
```typescript
// Issue: Exit animations not playing
<AnimatePresence>
  {show && <motion.div exit={{ opacity: 0 }}>Content</motion.div>}
</AnimatePresence>

// Solution: Ensure unique keys
<AnimatePresence>
  {show && (
    <motion.div 
      key="unique-key"
      exit={{ opacity: 0 }}
    >
      Content
    </motion.div>
  )}
</AnimatePresence>
```

### 4. Responsive Issues

#### Mobile Menu Not Working
```typescript
// Issue: Menu state not updating
const [isOpen, setIsOpen] = useState(false);

// Check: Event handlers
<button onClick={() => setIsOpen(!isOpen)}>
  {isOpen ? <X /> : <Menu />}
</button>

// Check: Conditional rendering
{isOpen && (
  <div className="mobile-menu">
    {/* Menu content */}
  </div>
)}
```

#### Viewport Issues
```css
/* Issue: Content overflowing on mobile */
.container {
  width: 1200px;  /* Fixed width */
}

/* Solution: Responsive width */
.container {
  width: 100%;
  max-width: 1200px;
  padding: 0 1.5rem;
}
```

#### Touch Events Not Working
```typescript
// Issue: Hover effects on mobile
:hover {
  transform: scale(1.05);
}

// Solution: Use media queries
@media (hover: hover) {
  :hover {
    transform: scale(1.05);
  }
}

// Or use Framer Motion
whileHover={{ scale: 1.05 }}  // Automatically handles touch devices
```

### 5. Performance Issues

#### Large Bundle Size
```bash
# Check bundle size
npm run build
npm run analyze  # If you have bundle analyzer

# Solutions:
# 1. Dynamic imports
const HeavyComponent = dynamic(() => import('./HeavyComponent'));

# 2. Remove unused dependencies
npm uninstall unused-package

# 3. Optimize images
# Use next/image with proper sizing
```

#### Slow Page Load
```typescript
// Issue: All components loading at once
import Header from './Header';
import Hero from './Hero';
import About from './About';

// Solution: Code splitting
import dynamic from 'next/dynamic';

const About = dynamic(() => import('./About'), {
  loading: () => <div>Loading...</div>
});
```

#### Memory Leaks
```typescript
// Issue: Event listeners not cleaned up
useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 50);
  window.addEventListener('scroll', handleScroll);
  // Missing cleanup!
}, []);

// Solution: Proper cleanup
useEffect(() => {
  const handleScroll = () => setScrolled(window.scrollY > 50);
  window.addEventListener('scroll', handleScroll);
  
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);
```

### 6. Deployment Issues

#### Vercel Build Failures
```bash
# Error: Build failed with exit code 1
Error: Command "npm run build" exited with 1

# Solution 1: Check build locally
npm run build

# Solution 2: Check environment variables
# Vercel Dashboard > Project > Settings > Environment Variables

# Solution 3: Check Node.js version
# package.json
{
  "engines": {
    "node": ">=18.0.0"
  }
}
```

#### Static Export Issues
```typescript
// Issue: Dynamic features not working in static export
export default function Page() {
  const router = useRouter();  // Won't work in static export
}

// Solution: Check next.config.js
module.exports = {
  output: 'export',  // Remove if using server features
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}
```

#### Environment Variables Not Working
```bash
# Issue: Variables undefined in production
console.log(process.env.MY_VAR);  // undefined

# Solution: Use NEXT_PUBLIC_ prefix for client-side
NEXT_PUBLIC_API_URL=https://api.example.com

# Or use server-side only (no prefix)
API_SECRET=secret-key  # Only available server-side
```

---

## 🔍 Debugging Techniques

### 1. Console Debugging

```typescript
// Debug component renders
useEffect(() => {
  console.log('Component mounted');
  return () => console.log('Component unmounted');
}, []);

// Debug state changes
useEffect(() => {
  console.log('State changed:', state);
}, [state]);

// Debug props
console.log('Props received:', props);
```

### 2. React Developer Tools

```bash
# Install React DevTools browser extension
# Chrome: React Developer Tools
# Firefox: React Developer Tools

# Features:
# - Component tree inspection
# - Props and state debugging
# - Performance profiling
# - Hook debugging
```

### 3. Network Debugging

```typescript
// Debug API calls
fetch('/api/contact')
  .then(response => {
    console.log('Response status:', response.status);
    return response.json();
  })
  .then(data => console.log('Response data:', data))
  .catch(error => console.error('Fetch error:', error));
```

### 4. Performance Debugging

```typescript
// Measure component render time
const start = performance.now();
// Component render logic
const end = performance.now();
console.log(`Render time: ${end - start}ms`);

// Use React Profiler
import { Profiler } from 'react';

<Profiler id="MyComponent" onRender={(id, phase, actualDuration) => {
  console.log('Render info:', { id, phase, actualDuration });
}}>
  <MyComponent />
</Profiler>
```

---

## 🛠️ Development Tools

### 1. VS Code Extensions

```json
// .vscode/extensions.json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### 2. ESLint Configuration

```json
// .eslintrc.json
{
  "extends": [
    "next/core-web-vitals",
    "@typescript-eslint/recommended"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error",
    "react-hooks/exhaustive-deps": "warn"
  }
}
```

### 3. Prettier Configuration

```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```

---

## 📊 Performance Monitoring

### 1. Lighthouse Audit

```bash
# Run Lighthouse audit
npm install -g lighthouse

# Audit local development
lighthouse http://localhost:3000 --view

# Audit production
lighthouse https://yoursite.com --view
```

### 2. Web Vitals Monitoring

```typescript
// pages/_app.tsx or app/layout.tsx
export function reportWebVitals(metric) {
  console.log(metric);
  
  // Send to analytics
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
    });
  }
}
```

### 3. Bundle Analysis

```bash
# Install bundle analyzer
npm install --save-dev @next/bundle-analyzer

# next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // Your Next.js config
});

# Run analysis
ANALYZE=true npm run build
```

---

## 🔧 Quick Fixes

### 1. Clear All Caches

```bash
# Clear Next.js cache
rm -rf .next

# Clear npm cache
npm cache clean --force

# Clear node_modules
rm -rf node_modules package-lock.json
npm install

# Clear browser cache
# Chrome: Ctrl+Shift+R (hard refresh)
# Firefox: Ctrl+F5
```

### 2. Reset Git State

```bash
# Discard all changes
git reset --hard HEAD

# Clean untracked files
git clean -fd

# Reset to specific commit
git reset --hard <commit-hash>
```

### 3. Environment Reset

```bash
# Check Node.js version
node --version

# Update Node.js (using nvm)
nvm install 18
nvm use 18

# Verify npm version
npm --version

# Update npm
npm install -g npm@latest
```

---

## 📞 Getting Help

### 1. Error Message Analysis

```bash
# Read error messages carefully
Error: Cannot resolve module './components/Header'
       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
       This tells you exactly what's wrong

# Check file paths and imports
import Header from './components/Header';  // Relative path
import Header from '@/components/Header';  // Absolute path
```

### 2. Community Resources

- **Stack Overflow**: Search for specific error messages
- **GitHub Issues**: Check Next.js and Framer Motion repos
- **Discord Communities**: Next.js, React, Tailwind CSS
- **Reddit**: r/reactjs, r/nextjs, r/webdev

### 3. Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### 4. Creating Bug Reports

```markdown
## Bug Report Template

**Environment:**
- OS: Windows/Mac/Linux
- Node.js version: 
- npm version:
- Browser: Chrome/Firefox/Safari

**Steps to Reproduce:**
1. 
2. 
3. 

**Expected Behavior:**


**Actual Behavior:**


**Error Messages:**
```

**Code Sample:**
```typescript
// Minimal reproducible example
```

**Additional Context:**
- Screenshots
- Console logs
- Network tab info
```

---

## 🎯 Prevention Tips

### 1. Code Quality

```typescript
// Use TypeScript strictly
interface Props {
  title: string;
  optional?: boolean;
}

// Validate props
const Component: React.FC<Props> = ({ title, optional = false }) => {
  if (!title) {
    throw new Error('Title is required');
  }
  
  return <div>{title}</div>;
};
```

### 2. Testing

```bash
# Add basic tests
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Test component rendering
import { render, screen } from '@testing-library/react';
import Header from './Header';

test('renders navigation', () => {
  render(<Header />);
  expect(screen.getByText('Home')).toBeInTheDocument();
});
```

### 3. Version Control

```bash
# Commit frequently with clear messages
git add .
git commit -m "feat: add contact form validation"

# Use conventional commits
# feat: new feature
# fix: bug fix
# docs: documentation
# style: formatting
# refactor: code restructuring
# test: adding tests
```

### 4. Backup Strategy

```bash
# Regular backups
git push origin main

# Tag releases
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# Multiple remotes
git remote add backup https://github.com/username/portfolio-backup.git
git push backup main
```