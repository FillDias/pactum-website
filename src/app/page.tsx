import Navbar from '@/components/organisms/Navbar'
import Hero from '@/components/organisms/Hero'
import AppShowcase from '@/components/organisms/AppShowcase'
import Features from '@/components/organisms/Features'
import ApiSection from '@/components/organisms/ApiSection'
import ForWho from '@/components/organisms/ForWho'
import CtaFinal from '@/components/organisms/CtaFinal'
import Footer from '@/components/organisms/Footer'

export default function Home() {
  return (
    <main className="bg-[#FDFCF8]">
      <Navbar />
      <Hero />
      <AppShowcase />
      <Features />
      <ApiSection />
      <ForWho />
      <CtaFinal />
      <Footer />
    </main>
  )
}
