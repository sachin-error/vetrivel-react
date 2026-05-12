import HeroSection from '../components/HeroSection'
import SearchBar from '../components/SearchBar'
import AreaConverter from '../components/AreaConverter'
import PropertyGrid from '../components/PropertyGrid'
import CounterSection from '../components/CounterSection'
import WhyChooseUs from '../components/WhyChooseUs'
import PropertyCategories from '../components/PropertyCategories'
import ContactForm from '../components/ContactForm'

export default function Home() {
  return (
    <main>
      {/* 1. Hero with Contact Form */}
      <HeroSection />

      {/* 2. Property Search Bar */}
      <SearchBar />

      {/* 3. Area Converter */}
      <AreaConverter />

      {/* 4. Featured Properties Grid */}
      <PropertyGrid />

      {/* 5. Contact Form Section */}
      <ContactForm />

      {/* 6. Why Choose Us */}
      <WhyChooseUs />

      {/* 7. Stats Counters */}
      <CounterSection />

      {/* 8. Property Categories */}
      <PropertyCategories />
    </main>
  )
}
