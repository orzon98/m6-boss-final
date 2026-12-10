import "./globals.css";
import Link from 'next/link';



export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        
        <nav className="flex gap-4 justify-around bg-slate-800 text-white p-4">
          <Link href="/" className="px-4 py-2 hover:text-cyan-700 hover:underline focus-visible:underline">
            Inicio
          </Link>
          <Link href="/vias" className="px-4 py-2 hover:text-cyan-700 hover:underline focus-visible:underline">
            Vias
          </Link>
          <Link href="/nueva" className="px-4 py-2 hover:text-cyan-700 hover:underline focus-visible:underline">
            Nueva via
          </Link>
        </nav>
        
        {children}
      </body>
    </html>
  );
}
