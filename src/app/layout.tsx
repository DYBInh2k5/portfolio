import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Võ Duy Bình | Portfolio - Full Stack, AI/ML, Mobile & Digital Marketing",
  description: "Portfolio của Võ Duy Bình – chuyên về phát triển web, AI/ML, ứng dụng di động và chiến lược Digital Marketing. Xem các dự án, dịch vụ và thông tin liên hệ.",
  keywords: ["Võ Duy Bình", "Portfolio", "Full Stack Developer", "AI/ML", "React", "Next.js", "Python", "Digital Marketing"],
  authors: [{ name: "Võ Duy Bình", url: "https://github.com/DYBInh2k5" }],
  creator: "Võ Duy Bình",
  alternates: {
    canonical: "https://your-domain.com"
  },
  icons: {
    icon: "/icon.svg"
  },
  openGraph: {
    title: "Võ Duy Bình | Portfolio - Full Stack, AI/ML, Mobile & Digital Marketing",
    description: "Portfolio của Võ Duy Bình – chuyên về phát triển web, AI/ML, ứng dụng di động và chiến lược Digital Marketing.",
    url: "https://your-domain.com",
    type: "website",
    locale: "vi_VN",
    siteName: "Võ Duy Bình Portfolio",
    images: [{ url: "/images/projects/ai-content-generator.svg", width: 1200, height: 800, alt: "Võ Duy Bình Portfolio" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Võ Duy Bình | Portfolio - Full Stack, AI/ML, Mobile & Digital Marketing",
    description: "Portfolio của Võ Duy Bình – chuyên về phát triển web, AI/ML, ứng dụng di động và chiến lược Digital Marketing.",
    images: ["/images/projects/ai-content-generator.svg"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                darkMode: "class",
                theme: {
                  extend: {
                    colors: {
                      "primary": "#135bec",
                      "background-light": "#f6f6f8",
                      "background-dark": "#0a0f1a",
                      "card-dark": "#111827",
                    },
                    fontFamily: {
                      "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
                    },
                  },
                },
              }
            `,
          }}
        />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}