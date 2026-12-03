import Header from "../components/Header"
import Landing from "../components/Landing"
import TechnicalSkills from "@/components/TechnicalSkills"
import ProfessionalExperience from "@/components/ProfessionalExperience"
import FeaturedProjects from "@/components/FeaturedProjects"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <Header />
      <main>
        <section id="home">
          <Landing />
        </section>
        <section id="skills" className="scroll-mt-20">
          <TechnicalSkills />
        </section>
        <section id="experience" className="scroll-mt-20">
          <ProfessionalExperience />
        </section>
        <section id="projects" className="scroll-mt-20">
          <FeaturedProjects />
        </section>
        <section id="contact" className="scroll-mt-20">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}
