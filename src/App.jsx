import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Internships from './components/Internships'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import GithubSection from './components/GithubSection'
import Contact from './components/Contact'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-base-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Internships />
        <Projects />
        <Certifications />
        <GithubSection />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
