import '../styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Bipolar Factory — Dedicated Technology Partner',
  description:
    'A collective of forward-thinking minds harnessing the power of technology for the betterment of society. Custom software, digital transformation, and enterprise products from Coimbatore.',
  keywords: 'software development, digital transformation, technical consulting, custom applications, Coimbatore',
  openGraph: {
    title: 'Bipolar Factory',
    description: 'Innovations of tomorrow, delivered today.',
    url: 'https://bipolarfactory.com',
    siteName: 'Bipolar Factory',
    locale: 'en_IN',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
