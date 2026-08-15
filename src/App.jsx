import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import TeachingInterest from './components/TeachingInterest'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Extras from './components/Extras'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <TeachingInterest />
        <Skills />
        <Experience />
        <Education />
        <Extras />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
