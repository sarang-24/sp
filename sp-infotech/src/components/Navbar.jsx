import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollTo = (e, href) => {
        e.preventDefault()
        setIsOpen(false)
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-primary/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5'
                    : 'bg-transparent'
                }`}
        >
            <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <a href="#home" onClick={(e) => scrollTo(e, '#home')} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center"
                            style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '1rem', color: 'white' }}>
                            SP
                        </div>
                        <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.25rem', color: 'white' }}>
                            SP <span className="gradient-text">Infotech</span>
                        </span>
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollTo(e, link.href)}
                                className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-white transition-colors duration-300 relative group"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-secondary to-accent group-hover:w-3/4 transition-all duration-300 rounded-full" />
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={(e) => scrollTo(e, '#contact')}
                            className="ml-4 px-6 py-2.5 bg-gradient-to-r from-secondary to-secondary-light text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-secondary/25 transition-all duration-300"
                        >
                            Get Started
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 rounded-xl text-white"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-primary-light/95 backdrop-blur-xl border-t border-white/5 overflow-hidden"
                    >
                        <div className="px-6 py-6 space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollTo(e, link.href)}
                                    className="block px-4 py-3 text-text-secondary hover:text-white hover:bg-surface/50 rounded-xl transition-all font-medium"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={(e) => scrollTo(e, '#contact')}
                                className="block mt-4 px-4 py-3 bg-gradient-to-r from-secondary to-secondary-light text-white text-center font-semibold rounded-xl"
                            >
                                Get Started
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}

export default Navbar
