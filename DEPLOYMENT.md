# 🚀 Deployment Guide

Hướng dẫn deploy portfolio website lên các platform phổ biến.

## 📋 Pre-deployment Checklist

### ✅ Code Quality
- [x] Build thành công (`npm run build`)
- [x] Không có TypeScript errors
- [x] Không có ESLint warnings  
- [x] Test trên multiple browsers
- [x] Test responsive trên mobile/tablet

### ✅ Content Review
- [x] Cập nhật thông tin cá nhân (Võ Duy Bình)
- [x] Kiểm tra links (GitHub, LinkedIn, Facebook, GitLab, email)
- [x] Profile image đã kích hoạt
- [ ] Cập nhật projects với dữ liệu thật (tùy chọn)
- [x] Kiểm tra spelling và grammar
- [x] Social media links hoạt động

### ✅ SEO & Performance
- [x] Meta tags đầy đủ với thông tin Võ Duy Bình
- [x] Open Graph images
- [x] Favicon
- [ ] Sitemap (sẽ tự động tạo khi deploy)
- [x] Performance audit (Lighthouse ready)

---

## 🌐 Vercel (Recommended)

Vercel là platform tốt nhất cho Next.js applications.

### 1. Setup Repository

```bash
# Initialize git (nếu chưa có)
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/yourusername/portfolio.git
git branch -M main
git push -u origin main
```

### 2. Deploy với Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# ? Set up and deploy "~/portfolio"? [Y/n] y
# ? Which scope do you want to deploy to? Your Account
# ? Link to existing project? [y/N] n
# ? What's your project's name? portfolio
# ? In which directory is your code located? ./
```

### 3. Deploy với Vercel Dashboard

1. Truy cập [vercel.com](https://vercel.com)
2. Login với GitHub account
3. Click "New Project"
4. Import repository
5. Configure settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: Leave empty
6. Click "Deploy"

### 4. Custom Domain

```bash
# Add domain via CLI
vercel domains add yourdomain.com

# Or via dashboard:
# Project Settings > Domains > Add Domain
```

### 5. Environment Variables

```bash
# Add via CLI
vercel env add NEXT_PUBLIC_GA_ID

# Or via dashboard:
# Project Settings > Environment Variables
```

---

## 🐙 GitHub Pages

Deploy static version lên GitHub Pages.

### 1. Install gh-pages

```bash
npm install --save-dev gh-pages
```

### 2. Update package.json

```json
{
  "scripts": {
    "export": "next build && next export",
    "deploy": "gh-pages -d out"
  }
}
```

### 3. Update next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
```

### 4. Deploy

```bash
npm run export
npm run deploy
```

### 5. Configure GitHub Pages

1. Repository Settings > Pages
2. Source: Deploy from a branch
3. Branch: gh-pages
4. Folder: / (root)

**URL**: `https://yourusername.github.io/portfolio`

---

## 🌊 Netlify

Deploy với drag-and-drop hoặc Git integration.

### 1. Build for Production

```bash
npm run build
```

### 2. Manual Deploy

1. Truy cập [netlify.com](https://netlify.com)
2. Drag folder `.next` vào deploy area
3. Site sẽ được deploy tự động

### 3. Git Integration

1. Connect GitHub repository
2. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
3. Deploy

### 4. Custom Domain

1. Site Settings > Domain management
2. Add custom domain
3. Configure DNS records

### 5. Environment Variables

1. Site Settings > Environment variables
2. Add variables

---

## ☁️ AWS Amplify

Deploy với AWS infrastructure.

### 1. Install Amplify CLI

```bash
npm install -g @aws-amplify/cli
amplify configure
```

### 2. Initialize Amplify

```bash
amplify init

# Follow prompts:
# ? Enter a name for the project: portfolio
# ? Enter a name for the environment: prod
# ? Choose your default editor: Visual Studio Code
# ? Choose the type of app: javascript
# ? What javascript framework: react
# ? Source Directory Path: src
# ? Distribution Directory Path: .next
# ? Build Command: npm run build
# ? Start Command: npm run start
```

### 3. Add Hosting

```bash
amplify add hosting

# Choose: Amazon CloudFront and S3
```

### 4. Deploy

```bash
amplify publish
```

---

## 🔥 Firebase Hosting

Deploy với Google Firebase.

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
```

### 2. Initialize Firebase

```bash
firebase init hosting

# Configure:
# ? What do you want to use as your public directory? .next
# ? Configure as a single-page app? Yes
# ? Set up automatic builds and deploys with GitHub? Yes (optional)
```

### 3. Build & Deploy

```bash
npm run build
firebase deploy
```

---

## 🐳 Docker Deployment

Containerize application cho deployment.

### 1. Create Dockerfile

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### 2. Create .dockerignore

```
node_modules
.next
.git
*.md
Dockerfile
.dockerignore
```

### 3. Build & Run

```bash
# Build image
docker build -t portfolio .

# Run container
docker run -p 3000:3000 portfolio
```

---

## 🌍 Custom VPS/Server

Deploy trên VPS với PM2.

### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2
```

### 2. Upload Code

```bash
# Clone repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Install dependencies
npm install

# Build
npm run build
```

### 3. PM2 Configuration

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'portfolio',
    script: 'npm',
    args: 'start',
    cwd: '/path/to/portfolio',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
```

### 4. Start with PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 5. Nginx Configuration

```nginx
# /etc/nginx/sites-available/portfolio
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## 🔒 SSL Certificate

### Vercel/Netlify
SSL tự động được cung cấp.

### Custom Domain với Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

---

## 📊 Monitoring & Analytics

### 1. Google Analytics

```typescript
// src/lib/gtag.ts
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}

export const event = ({ action, category, label, value }) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  })
}
```

### 2. Vercel Analytics

```bash
npm install @vercel/analytics
```

```typescript
// src/app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### 3. Performance Monitoring

```typescript
// src/lib/performance.ts
export const reportWebVitals = (metric) => {
  console.log(metric)
  
  // Send to analytics
  gtag('event', metric.name, {
    value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    event_category: 'Web Vitals',
    non_interaction: true,
  })
}
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build
      run: npm run build
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🐛 Troubleshooting

### Common Issues

**1. Build Errors**
```bash
# Clear cache
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

**2. Image Optimization Issues**
```typescript
// next.config.js
module.exports = {
  images: {
    unoptimized: true, // For static export
    domains: ['yourdomain.com'], // For external images
  }
}
```

**3. Routing Issues**
```typescript
// next.config.js
module.exports = {
  trailingSlash: true, // For static hosting
  basePath: '/portfolio', // For subdirectory deployment
}
```

**4. Environment Variables**
```bash
# Make sure variables start with NEXT_PUBLIC_ for client-side
NEXT_PUBLIC_API_URL=https://api.example.com
```

---

## 📈 Post-Deployment

### 1. Performance Audit
- Run Lighthouse audit
- Check Core Web Vitals
- Optimize images và fonts
- Enable compression

### 2. SEO Check
- Submit sitemap to Google Search Console
- Verify structured data
- Check mobile-friendliness
- Monitor search rankings

### 3. Monitoring Setup
- Setup uptime monitoring
- Configure error tracking
- Monitor performance metrics
- Setup alerts

### 4. Backup Strategy
- Regular code backups
- Database backups (if applicable)
- Asset backups
- Deployment rollback plan

---

## 🔗 Useful Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [GitHub Pages Guide](https://pages.github.com)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [AWS Amplify](https://docs.amplify.aws)

---

## 📞 Support

Nếu gặp vấn đề trong quá trình deployment:

1. Check build logs để tìm errors
2. Verify environment variables
3. Test locally trước khi deploy
4. Check platform-specific documentation
5. Search community forums
6. Create issue trên GitHub repository