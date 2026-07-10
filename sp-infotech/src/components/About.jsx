import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiHeart, HiLightBulb, HiEye } from 'react-icons/hi'

const items = [
    { icon: HiHeart, title: 'About Us', desc: 'SP Infotech is a dynamic digital agency specializing in creating exceptional digital experiences. We combine creativity with technology to deliver solutions that drive business growth and establish strong digital presence for our clients.', color: 'from-secondary to-secondary-light' },
    { icon: HiLightBulb, title: 'Our Mission', desc: 'To empower businesses with innovative digital solutions that transform their online presence. We strive to deliver exceptional quality, creative excellence, and measurable results for every project we undertake.', color: 'from-accent to-accent-light' },
    { icon: HiEye, title: 'Our Vision', desc: 'To become the most trusted digital partner for businesses worldwide. We envision a future where every business has access to world-class digital services that help them thrive in the digital economy.', color: 'from-purple-500 to-pink-500' },
]

const About = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="about" className="relative py-24 lg:py-32" style={{ backgroundColor: '#0B0F19' }} ref={ref}>
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-4">
                        About Us
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                        className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-5">
                        Know More <span className="gradient-text">About Us</span>
                    </motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
                        className="text-text-secondary text-lg leading-relaxed">
                        We are committed to helping businesses thrive in the digital world
                    </motion.p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {items.map((item, i) => (
                        <motion.div key={item.title}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 + i * 0.15 }}
                            whileHover={{ y: -5 }}
                            className="group p-8 rounded-3xl border border-white/5 hover:border-secondary/20 transition-all duration-500 h-full"
                            style={{ backgroundColor: 'rgba(17,24,39,0.5)' }}
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                                <item.icon className="text-white text-3xl" />
                            </div>
                            <h3 className="font-heading font-semibold text-2xl text-white mb-4">{item.title}</h3>
                            <p className="text-text-secondary leading-relaxed">{item.desc}</p>
                            <div className={`mt-6 w-16 h-1 rounded-full bg-gradient-to-r ${item.color} opacity-50 group-hover:w-24 group-hover:opacity-100 transition-all duration-500`} />
                        </motion.div>
                    ))}
                </div>

                {/* CTA Banner */}
                <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 }}
                    className="p-8 lg:p-12 rounded-3xl border border-white/5"
                    style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.08), rgba(17,24,39,0.5), rgba(0,200,150,0.08))' }}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">
                                Ready to Start Your <span className="gradient-text">Digital Journey?</span>
                            </h3>
                            <p className="text-text-secondary leading-relaxed">
                                Join 30+ satisfied clients who have transformed their digital presence with SP Infotech.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4 lg:justify-end">
                            <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                                className="px-8 py-3.5 bg-gradient-to-r from-secondary to-secondary-light text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-secondary/25 transition-all duration-300">
                                Contact Us
                            </a>
                            <a href="#services" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}
                                className="px-8 py-3.5 border border-white/10 hover:border-secondary/40 text-white font-semibold rounded-2xl transition-all duration-300 hover:bg-secondary/5">
                                Our Services
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
