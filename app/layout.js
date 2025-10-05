import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { Film, Upload } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'StreamBox - Personal Video Streaming',
  description: 'Your personal video streaming platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
          <header className="bg-black/50 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2">
                <Film className="w-8 h-8 text-red-600" />
                <span className="text-2xl font-bold text-white">StreamBox</span>
              </Link>
              <nav className="flex space-x-4">
                <Link
                  href="/"
                  className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/upload"
                  className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors flex items-center space-x-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload</span>
                </Link>
              </nav>
            </div>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}