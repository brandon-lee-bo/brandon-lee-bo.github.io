import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { getConfig } from "@/lib/config";

export async function generateMetadata(): Promise<Metadata> {
  const config = getConfig();
  return {
    title: {
      default: config.site.title,
      template: `%s | ${config.site.title}`,
    },
    description: config.site.description,
    keywords: [
      config.author.name,
      "Computer Architecture",
      "Hardware-Software Co-Design",
      "AI Systems",
      config.author.institution,
    ],
    authors: [{ name: config.author.name }],
    creator: config.author.name,
    publisher: config.author.name,
    icons: {
      icon: config.site.favicon,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      title: config.site.title,
      description: config.site.description,
      siteName: `${config.author.name} — Academic Homepage`,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getConfig();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href={config.site.favicon} type="image/svg+xml" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <Navigation items={config.navigation} siteTitle={config.site.title} />
        <main className="min-h-[calc(100vh-8rem)]">{children}</main>
        <Footer
          authorName={config.author.name}
          lastUpdated={config.site.last_updated}
        />
      </body>
    </html>
  );
}
