import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi'

const Contact = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
        setFormData({ name: '', email: '', phone: '', message: '' })
    }

    const contactInfo = [
        { icon: HiMail, label: 'Email Us', value: 'hello@spinfotech.com', color: 'from-secondary to-secondary-light' },
        { icon: HiPhone, label: 'Call Us', value: '+91 98765 43210', color: 'from-accent to-accent-light' },
        { icon: HiLocationMarker, label: 'Visit Us', value: 'Pune, Maharashtra, India', color: 'from-purple-500 to-pink-500' },
    ]

    const inputClass = 'w-full px-4 py-3.5 rounded-xl bg-primary/60 border border-white/10 text-white placeholder-text-muted focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary/50 transition-all duration-300'

    return (
        <section id="contact" className="relative py-24 lg:py-32 bg-primary" ref={ref}>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px]" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-4">Contact Us</motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Get In <span className="gradient-text">Touch</span></motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} className="text-text-secondary text-lg">Have a project in mind? Let&apos;s discuss how we can help you grow</motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }} className="lg:col-span-2 space-y-6">
                        <div className="mb-8">
                            <h3 className="font-heading font-semibold text-2xl text-white mb-3">Let&apos;s Build Something Amazing</h3>
                            <p className="text-text-secondary leading-relaxed">Fill out the form and we&apos;ll get back to you as soon as possible.</p>
                        </div>
                        {contactInfo.map((info, i) => (
                            <motion.div key={info.label} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-surface/40 transition-all duration-300 group">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}><info.icon className="text-white text-xl" /></div>
                                <div><span className="block text-text-muted text-sm mb-1">{info.label}</span><span className="text-white font-medium">{info.value}</span></div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }} className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="p-8 lg:p-10 rounded-3xl bg-surface/40 backdrop-blur-sm border border-white/5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                                <div><label htmlFor="name" className="block text-text-secondary text-sm font-medium mb-2">Full Name</label><input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" className={inputClass} /></div>
                                <div><label htmlFor="email" className="block text-text-secondary text-sm font-medium mb-2">Email Address</label><input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" className={inputClass} /></div>
                            </div>
                            <div className="mb-5"><label htmlFor="phone" className="block text-text-secondary text-sm font-medium mb-2">Phone Number</label><input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputClass} /></div>
                            <div className="mb-6"><label htmlFor="message" className="block text-text-secondary text-sm font-medium mb-2">Your Message</label><textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="Tell us about your project..." className={`${inputClass} resize-none`} /></div>
                            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className={`w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 ${submitted ? 'bg-accent shadow-lg shadow-accent/30' : 'bg-gradient-to-r from-secondary to-secondary-light hover:shadow-lg hover:shadow-secondary/30'}`}>
                                {submitted ? (<><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Message Sent!</>) : (<><HiPaperAirplane className="rotate-90" />Send Message</>)}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
