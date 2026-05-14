import Navbar from '@/components/organisms/Navbar'
import Footer from '@/components/organisms/Footer'

interface Props {
  children: React.ReactNode
}

export default function PageLayout({ children }: Props) {
  return (
    <main className="bg-[#FDFCF8] min-h-screen">
      <Navbar />
      {children}
      <Footer />
    </main>
  )
}
