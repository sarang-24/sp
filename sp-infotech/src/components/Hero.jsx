import { motion } from 'framer-motion'
import { HiArrowRight, HiChevronDown } from 'react-icons/hi'

const Hero = () => {
    const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid-pattern">
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[100px]" />
                <motion.div className="absolute top-1/3 right-1/4 w-3 h-3 bg-secondary rounded-full opacity-50"
                    animate={{ y: [0, -25, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-accent rounded-full opacity-30"
                    animate={{ y: [0, 15, 0], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 text-center py-32">
                {/* Badge */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                    className="mb-8">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        Trusted Digital Agency
                    </span>
                </motion.div>

                {/* Heading */}
                <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                    className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
                    We Build Your <br className="hidden sm:block" />
                    <span className="gradient-text">Digital Future</span>
                </motion.h1>

                {/* Subheading */}
                <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-text-secondary text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed">
                    Website, App Development & Digital Marketing Agency
                </motion.p>

                {/* CTA buttons */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <button onClick={() => scrollTo('#contact')}
                        className="group relative px-8 py-4 bg-gradient-to-r from-secondary to-secondary-light text-white font-semibold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-secondary/25 hover:-translate-y-0.5 w-full sm:w-auto cursor-pointer">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Get Started <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-secondary-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </button>
                    <button onClick={() => scrollTo('#services')}
                        className="group px-8 py-4 border border-white/10 hover:border-secondary/40 text-white font-semibold rounded-2xl transition-all duration-300 hover:bg-secondary/5 w-full sm:w-auto cursor-pointer">
                        <span className="flex items-center justify-center gap-2">
                            View Services <HiChevronDown className="group-hover:translate-y-0.5 transition-transform" />
                        </span>
                    </button>
                </motion.div>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
                    {[
                        { value: '50+', label: 'Projects Done' },
                        { value: '30+', label: 'Happy Clients' },
                        { value: '3+', label: 'Years Experience' },
                        { value: '24/7', label: 'Support' },
                    ].map((stat) => (
                        <div key={stat.label}
                            className="text-center p-4 sm:p-5 rounded-2xl bg-surface/30 border border-white/5 hover:border-secondary/20 transition-all duration-300">
                            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                            <div className="text-text-muted text-xs sm:text-sm">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-secondary"
                        animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }} />
                </div>
            </motion.div>
        </section>
    )
}

export default Hero
