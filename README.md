# 🚀 Võ Duy Bình Portfolio

Portfolio website hiện đại được xây dựng với Next.js, Tailwind CSS và Framer Motion, tối ưu hóa với nhiều animation đẹp mắt và responsive design.

## 👨‍💻 Về tác giả

**Võ Duy Bình** - Multi-talented Tech Professional
- 🎓 Sinh viên Đại học Hoa Sen (2021-2025) - Khoa Công nghệ Thông tin
- 💼 Chuyên về Full Stack Development, AI/ML, Mobile Apps và Digital Marketing
- 🌍 Ho Chi Minh City, Vietnam
- 📧 binhvo20055@gmail.com | binh.vd01500@sinhvien.hoasen.edu.vn

## ✨ Tính năng

- **🎨 Design hiện đại**: Dark theme với glassmorphism effects
- **⚡ Performance cao**: Built với Next.js 14 và Tailwind CSS CDN
- **🎭 Animation mượt mà**: Sử dụng Framer Motion cho các hiệu ứng chuyển động
- **📱 Responsive**: Tối ưu cho mọi thiết bị từ mobile đến desktop
- **🔧 TypeScript**: Type-safe development
- **🎯 SEO Optimized**: Meta tags và structured data
- **♿ Accessibility**: WCAG compliant
- **🖼️ Image Integration**: Hỗ trợ profile và project images
- **🌐 Multi-page**: Trang chủ + trang Projects riêng biệt

## 🏗️ Cấu trúc dự án

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css           # Global styles & animations
│   │   ├── layout.tsx            # Root layout với metadata
│   │   ├── page.tsx              # Trang chủ (single-page app)
│   │   └── projects/
│   │       ├── layout.tsx        # Layout cho trang projects
│   │       └── page.tsx          # Trang "Tất Cả Dự Án"
│   └── components/
│       └── ProjectDataNotice.tsx # Component thông báo dữ liệu
├── public/
│   └── images/
│       ├── profile.jpg           # Ảnh đại diện (đã kích hoạt)
│       ├── background/
│       │   └── hero-bg.jpg       # Background hero section
│       ├── projects/             # Ảnh dự án (chưa có)
│       └── skills/               # Ảnh skills (chưa có)
├── *.md                          # Tài liệu hướng dẫn
└── package.json
```

## 🚀 Cài đặt & Chạy

### Prerequisites
- Node.js 18+ 
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

### Build production
```bash
npm run build
npm start
```

## 🌐 Các trang

### 1. Trang chủ (/)
- **Header**: Navigation với active section tracking
- **Hero**: Animated introduction với mouse effects
- **About**: Profile image + thông tin cá nhân (tiếng Việt)
- **Skills**: 4 categories (Frontend, Backend, Mobile & AI, Marketing & Design)
- **Projects**: 2 dự án nổi bật với link "Xem Tất Cả Dự Án"
- **Education**: Timeline học vấn với Đại học Hoa Sen
- **Contact**: Email + 5 social media links (GitHub, LinkedIn, Facebook, GitLab, Email)
- **Footer**: Copyright và navigation

### 2. Trang Projects (/projects)
- **Filter system**: Theo category (All, AI/ML, Web App, Automation, Mobile)
- **Project grid**: Responsive 1-2-3 columns
- **Project cards**: Với status badges, tech stack, features
- **Navigation**: Header với link về trang chủ
- **CTA section**: Liên hệ và back to home

## 📦 Tech Stack

- **Framework**: Next.js 14 với App Router
- **Styling**: Tailwind CSS (CDN approach)
- **Animation**: Framer Motion
- **Icons**: Material Symbols (Google)
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)
- **Deployment**: Vercel ready

## 🎯 Sections chi tiết

### Header/Navigation
- Fixed header với smooth scrolling
- Mobile-responsive (chưa implement mobile menu)
- Active link highlighting với animation
- Logo với terminal icon

### Hero Section (#home)
- Animated introduction với stagger effects
- Mouse follower background effects
- Interactive floating icons
- CTA buttons với hover animations
- Statistics và status badge

### About Section (#about)
- **Profile image**: ✅ Đã kích hoạt `/images/profile.jpg`
- Personal summary bằng tiếng Việt
- Career goals và aspirations
- Key strengths grid
- Location: Ho Chi Minh City, Vietnam

### Skills Section (#skills)
- 4 categories với icons và colors
- Hover effects trên cards
- Skill tags với animations
- Responsive grid layout

### Projects Section (#projects)
- 2 dự án nổi bật trên trang chủ
- Link "Xem Tất Cả Dự Án" → `/projects`
- Project cards với hover overlays
- Tech stack badges
- GitHub và demo links

### Education Section (#education)
- Timeline layout với dots
- **Đại học Hoa Sen** (2021-2025) - status: primary
- **Full Stack Development** - self-taught
- **AI/ML & Digital Marketing** - continuous learning
- Achievements và coursework lists

### Contact Section (#contact)
- **Email chính**: binhvo20055@gmail.com
- **Email trường**: binh.vd01500@sinhvien.hoasen.edu.vn
- **Social media**: GitHub, LinkedIn, Facebook, GitLab, Email
- All links đã cập nhật với URLs thật
- Hover effects và animations

## 🔧 Customization

### Thay đổi thông tin cá nhân
Tất cả thông tin đã được customize cho Võ Duy Bình:
- Tên, email, social links
- Trường học: Đại học Hoa Sen
- Location: Ho Chi Minh City, Vietnam
- Skills và projects phù hợp với profile

### Thay đổi màu sắc
```javascript
// Trong Tailwind CDN config (layout.tsx)
colors: {
  "primary": "#135bec",           // Màu chính (xanh dương)
  "background-light": "#f6f6f8",  // Background sáng
  "background-dark": "#0a0f1a",   // Background tối
  "card-dark": "#111827",         // Card tối
}
```

### Thêm hình ảnh
- **Profile**: ✅ Đã có `/public/images/profile.jpg`
- **Projects**: Chưa có, cần thêm theo `IMAGE_GUIDE.md`
- **Background**: Có `/public/images/background/hero-bg.jpg`

## 📱 Responsive Design

- **Mobile**: < 768px (cần cải thiện mobile menu)
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🌙 Dark Mode

Portfolio sử dụng dark mode mặc định với:
- Class-based dark mode (`dark:`)
- Consistent theming across components
- Smooth transitions

## � Links & Social Media

Tất cả links đã được cập nhật:
- **GitHub**: https://github.com/DYBInh2k5
- **LinkedIn**: https://www.linkedin.com/in/bình-võ-duy-5a9891308/
- **Facebook**: https://www.facebook.com/binhdzkosai18cm
- **GitLab**: https://gitlab.com/DYBInh2k5
- **Email**: binhvo20055@gmail.com

## 📄 Tài liệu

- `IMAGE_GUIDE.md` - Hướng dẫn thêm hình ảnh
- `PROJECT_UPDATE_GUIDE.md` - Hướng dẫn cập nhật dữ liệu dự án
- `COMPONENTS.md` - Chi tiết về components
- `CUSTOMIZATION.md` - Hướng dẫn tùy chỉnh
- `DEPLOYMENT.md` - Hướng dẫn deploy
- `ANIMATIONS.md` - Chi tiết về animations
- `TROUBLESHOOTING.md` - Giải quyết vấn đề

## 🚀 Deployment

Website sẵn sàng deploy lên:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **AWS Amplify**
- **Firebase Hosting**

## 📞 Support

Nếu có vấn đề hoặc câu hỏi:
- Email: binhvo20055@gmail.com
- GitHub: https://github.com/DYBInh2k5

---

**Được xây dựng với ❤️, ☕ và lots of 💻 bởi Võ Duy Bình**