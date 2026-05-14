import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AppShowcase from '@/components/AppShowcase'
import Features from '@/components/Features'
import ApiSection from '@/components/ApiSection'
import ForWho from '@/components/ForWho'
import CtaFinal from '@/components/CtaFinal'
import Footer from '@/components/Footer'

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
