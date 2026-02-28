import { Amiri } from 'next/font/google';
import './globals.css'; // Pastikan globals.css di-import

const amiri = Amiri({ 
  subsets: ['arabic'], 
  weight: ['400', '700'], 
  variable: '--font-amiri' 
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={amiri.variable}> 
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}