import Hero from './components/Hero'
import Welcome from './components/Welcome'
import Location from './components/Location'
import Program from './components/Program'
import DressCode from './components/DressCode'
import Details from './components/Details'
import RsvpForm from './components/RsvpForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="site">
      <Hero />
      <Welcome />
      <div className="cream-section">
        <Location />
        <Program />
      </div>
      <DressCode />
      <div className="cream-section">
        <Details />
      </div>
      <RsvpForm />
      <Footer />
    </div>
  )
}
