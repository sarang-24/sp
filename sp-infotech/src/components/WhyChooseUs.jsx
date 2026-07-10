import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiLightningBolt, HiCurrencyDollar, HiUserGroup, HiSupport } from 'react-icons/hi'

const reasons = [
    { icon: HiLightningBolt, title: 'Fast Delivery', desc: 'We deliver projects on time without compromising quality. Our agile workflow ensures rapid development cycles.', stat: '48h', statLabel: 'Avg Response', color: 'from-yellow-500 to-orange-500' },
    { icon: HiCurrencyDollar, title: 'Affordable Price', desc: 'Premium quality services at competitive prices. Great digital solutions accessible to businesses of all sizes.', stat: '40%', statLabel: 'Cost Savings', color: 'from-emerald-500 to-green-500' },
    { icon: HiUserGroup, title: 'Professional Team', desc: 'Experienced designers, developers, and marketers bring diverse expertise to every project we undertake.', stat: '10+', statLabel: 'Experts', color: 'from-blue-500 to-indigo-500' },
    { icon: HiSupport, title: '24/7 Support', desc: 'Round-the-clock support to keep your digital assets running smoothly. We are always here when you need us.', stat: '99%', statLabel: 'Uptime', color: 'from-purple-500 to-pink-500' },
]

const WhyChooseUs = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="relative py-24 lg:py-32" style={{ backgroundColor: '#131829' }} ref={ref}>
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                        className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                        Why Choose Us
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
                        className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-5">
                        Why <span className="gradient-text">Choose Us</span>
                    </motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
                        className="text-text-secondary text-lg leading-relaxed">
                        We combine expertise, innovation, and dedication to deliver exceptional results
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reasons.map((r, i) => (
                        <motion.div key={r.title}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            whileHover={{ y: -6 }}
                            className="group p-7 rounded-3xl border border-white/5 hover:border-secondary/20 transition-all duration-500 text-center hover:shadow-xl hover:shadow-secondary/10"
                            style={{ backgroundColor: 'rgba(17,24,39,0.5)' }}
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-500`}>
                                <r.icon className="text-white text-3xl" />
                            </div>
                            <div className="mb-4">
                                <span className="text-3xl font-bold gradient-text">{r.stat}</span>
                                <span className="block text-text-muted text-xs mt-1">{r.statLabel}</span>
                            </div>
                            <h3 className="font-heading font-semibold text-lg text-white mb-3">{r.title}</h3>
                            <p className="text-text-secondary text-sm leading-relaxed">{r.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs
