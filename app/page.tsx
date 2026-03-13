import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import WhyChooseUs from '@/components/WhyChooseUs'
import PopularCourses from '@/components/PopularCourses'
import Accreditation from '@/components/Accreditation'
import Equipment from '@/components/Equipment'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <PopularCourses />
      <Accreditation />
      <Equipment />
      <CTA />
      <Footer />
    </main>
  )
}
