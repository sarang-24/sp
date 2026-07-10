import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div className="min-h-screen bg-primary">
            <Navbar />
            <Hero />
            <Services />
            <Portfolio />
            <About />
            <WhyChooseUs />
            <Contact />
            <Footer />
        </div>
    )
}

export default Home
