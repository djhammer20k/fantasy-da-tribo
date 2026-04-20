import type { Metadata } from 'next'
import { Barlow_Condensed, Inter, Space_Grotesk } from 'next/font/google'
import '@/styles/globals.css'
import { UserProvider } from '@/contexts/UserContext'
import TopNav from '@/components/layout/TopNav'
import Footer from '@/components/layout/Footer'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Fantasy da Tribo — CS2 Fantasy Platform',
  description: 'Monte seu time de CS2. Acompanhe ao vivo. Suba no ranking da Tribo do Gaules.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${barlowCondensed.variable} ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-background text-on-background font-body min-h-screen">
        <UserProvider>
          <TopNav />
          <main>{children}</main>
          <Footer />
        </UserProvider>
      </body>
    </html>
  )
}
