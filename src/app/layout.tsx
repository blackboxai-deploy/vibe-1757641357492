import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Video Generator",
  description: "Generate amazing videos using AI technology with simple text prompts",
  keywords: "AI, video generation, artificial intelligence, video creation, text to video",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased min-h-screen`}>
        <div className="flex flex-col min-h-screen">
          <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">AI</span>
                  </div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    AI Video Generator
                  </h1>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-muted-foreground">
                    Create stunning videos with AI
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 flex">
            {children}
          </main>
          <footer className="border-t border-border bg-card/30 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div>© 2024 AI Video Generator. All rights reserved.</div>
                <div>Powered by advanced AI technology</div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}