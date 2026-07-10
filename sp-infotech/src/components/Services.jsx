import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiCode, HiDeviceMobile, HiSpeakerphone, HiChartBar, HiFilm, HiCamera } from 'react-icons/hi'

const services = [
    { icon: HiCode, title: 'Web Development', desc: 'Custom responsive websites built with modern technologies. From landing pages to complex web applications, we deliver scalable solutions.', color: 'from-blue-500 to-blue-600' },
    { icon: HiDeviceMobile, title: 'App Development', desc: 'Native and cross-platform mobile apps for iOS & Android. Seamless user experiences with cutting-edge technology.', color: 'from-purple-500 to-purple-600' },
    { icon: HiSpeakerphone, title: 'Social Media Handling', desc: 'Strategic social media management to boost your brand presence. Content creation, scheduling, and community engagement.', color: 'from-pink-500 to-pink-600' },
    { icon: HiChartBar, title: 'Digital Marketing', desc: 'Data-driven marketing strategies including SEO, SEM, email campaigns, and performance marketing to grow your business.', color: 'from-emerald-500 to-emerald-600' },
    { icon: HiFilm, title: 'Video Editing', desc: 'Professional video editing and post-production services. Reels, ads, promos, and cinematic content that captivate audiences.', color: 'from-orange-500 to-orange-600' },
    { icon: HiCamera, title: 'Photo & Video Shoot', desc: 'Professional photography and videography for products, events, and brand storytelling. High-quality visual content creation.', color: 'from-cyan-500 to-cyan-600' },
]

const Services = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="services" className="relative py-24 lg:py-32" style={{ backgroundColor: '#0B0F19' }} ref={ref}>
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-4">
                        Our Services
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.5 }}
                        className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-5">
                        What We <span className="gradient-text">Offer</span>
                    </motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-text-secondary text-lg leading-relaxed">
                        Comprehensive digital solutions tailored to elevate your brand and drive growth
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {services.map((s, i) => (
                        <motion.div key={s.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            whileHover={{ y: -6 }}
                            className="group relative flex flex-col p-7 sm:p-8 rounded-3xl border border-white/5 hover:border-secondary/25 transition-all duration-500 cursor-pointer hover:shadow-xl hover:shadow-secondary/10"
                            style={{ backgroundColor: 'rgba(17,24,39,0.5)' }}
                        >
                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                                <s.icon className="text-white text-2xl" />
                            </div>
                            {/* Title */}
                            <h3 className="font-heading font-semibold text-xl text-white mb-3 group-hover:text-secondary-light transition-colors duration-300">
                                {s.title}
                            </h3>
                            {/* Desc */}
                            <p className="text-text-secondary text-sm leading-relaxed flex-1">
                                {s.desc}
                            </p>
                            {/* Learn more */}
                            <div className="mt-5 flex items-center gap-2 text-secondary text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                Learn more
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
