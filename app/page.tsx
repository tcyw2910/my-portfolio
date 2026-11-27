import Navbar from "@/components/layout/Navbar";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";




export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b10] text-white">
    
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Projects */}
      <Projects />

      {/* Contact */}
      <Contact />

    </main>
  )
}