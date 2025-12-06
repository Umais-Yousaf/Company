import './App.css'
import About from './components/About'
import Header from './components/Header'
import Home from './components/Home'
import Services from './components/Services'
import Projects from './components/Projects'
import TechnologiesSection from './components/TechnologiesSection'
import Team from './components/Team'
import Contact from './components/Contact'


function App() {
  

  return (
    <>
     <Header/>
     <Home/> 
     <About/>
     <Services/>
     <Projects/>
     <TechnologiesSection/>
     <Team/>
     <Contact/>
    </>
  )
}

export default App
