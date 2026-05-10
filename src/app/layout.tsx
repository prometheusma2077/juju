import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '个人博客',
  description: '一个简洁的个人博客网站，用 Next.js 和 Markdown 构建',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                <a href="/" className="hover:text-gray-600 dark:hover:text-gray-400">
                  我的博客
                </a>
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                分享技术、思考和生活
              </p>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              {children}
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
                © 2024 我的博客. 保留所有权利。
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
