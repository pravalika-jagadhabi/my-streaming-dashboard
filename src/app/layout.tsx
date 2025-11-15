import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Streaming Dashboard',
  description: 'A simplified streaming dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-900 text-white min-h-screen">
        <header className="fixed top-0 left-0 right-0 bg-black/70 backdrop-blur z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">StreamClone</Link>
            <nav className="space-x-4">
              <Link href="/">Home</Link>
              <a href="#" onClick={(e)=>e.preventDefault()}>My List</a>
            </nav>
          </div>
        </header>

        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  )
}
