import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiExternalLink } from 'react-icons/hi'

const projects = [
    {
        title: 'E-commerce Website',
        category: 'Web Development',
        desc: 'A fully responsive e-commerce platform with product catalog, cart, checkout, and payment integration.',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        gradient: 'from-blue-600 via-purple-600 to-indigo-600',
    },
    {
        title: 'Business Website',
        category: 'Web Development',
        desc: 'Professional business website with modern design, contact forms, service pages, and CMS integration.',
        tags: ['Next.js', 'Tailwind', 'Sanity CMS'],
        gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    },
    {
        title: 'Mobile App',
        category: 'App Development',
        desc: 'Cross-platform mobile application with real-time features, push notifications, and smooth animations.',
        tags: ['React Native', 'Firebase', 'Redux'],
        gradient: 'from-orange-600 via-red-600 to-pink-600',
    },
]

const Portfolio = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="portfolio" className="relative py-24 lg:py-32" style={{ backgroundColor: '#131829' }} ref={ref}>
            <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                        Our Portfolio
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                        className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-5">
                        Recent <span className="gradient-text">Projects</span>
                    </motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
                        className="text-text-secondary text-lg leading-relaxed">
                        Explore some of our latest work that showcases our expertise
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((p, i) => (
                        <motion.div key={p.title}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                            whileHover={{ y: -8 }}
                            className="group cursor-pointer flex flex-col"
                        >
                            {/* Image area */}
                            <div className={`relative h-52 sm:h-60 rounded-2xl overflow-hidden bg-gradient-to-br ${p.gradient} mb-5`}>
                                {/* Pattern */}
                                <div className="absolute inset-0 opacity-10">
                                    <svg className="w-full h-full" viewBox="0 0 400 300">
                                        <defs>
                                            <pattern id={`grid-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                                            </pattern>
                                        </defs>
                                        <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                                        <rect x="120" y="80" width="160" height="120" rx="10" fill="white" opacity="0.08" />
                                        <rect x="140" y="100" width="80" height="8" rx="4" fill="white" opacity="0.15" />
                                        <rect x="140" y="116" width="120" height="6" rx="3" fill="white" opacity="0.1" />
                                        <rect x="140" y="130" width="100" height="6" rx="3" fill="white" opacity="0.08" />
                                        <rect x="140" y="160" width="60" height="24" rx="6" fill="white" opacity="0.12" />
                                    </svg>
                                </div>
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
                                {/* Hover icon */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                                        <HiExternalLink className="text-white text-xl" />
                                    </div>
                                </div>
                                {/* Badge */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 rounded-full bg-black/30 backdrop-blur text-white text-xs font-medium border border-white/10">
                                        {p.category}
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <h3 className="font-heading font-semibold text-xl text-white mb-2 group-hover:text-secondary-light transition-colors">
                                {p.title}
                            </h3>
                            <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                                {p.tags.map((tag) => (
                                    <span key={tag} className="px-3 py-1 rounded-lg text-text-muted text-xs font-medium border border-white/5"
                                        style={{ backgroundColor: '#111827' }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Portfolio
