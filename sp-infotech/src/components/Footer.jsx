import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'

const footerLinks = [
    {
        title: 'Services',
        links: ['Web Development', 'App Development', 'Social Media', 'Digital Marketing', 'Video Editing', 'Photo Shoot'],
    },
    {
        title: 'Company',
        links: ['About Us', 'Portfolio', 'Careers', 'Blog', 'Contact'],
    },
    {
        title: 'Support',
        links: ['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQ'],
    },
]

const socialLinks = [
    { icon: FaFacebookF, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
    { icon: FaYoutube, href: '#', label: 'YouTube' },
]

const Footer = () => {
    return (
        <footer className="relative bg-primary-dark border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center font-heading font-bold text-lg text-white">SP</div>
                            <span className="font-heading font-bold text-xl text-white">SP <span className="gradient-text">Infotech</span></span>
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-sm">We build digital experiences that transform businesses. Your trusted partner for web development, app development, and digital marketing.</p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-text-secondary text-sm"><HiMail className="text-secondary" /> hello@spinfotech.com</div>
                            <div className="flex items-center gap-3 text-text-secondary text-sm"><HiPhone className="text-accent" /> +91 98765 43210</div>
                            <div className="flex items-center gap-3 text-text-secondary text-sm"><HiLocationMarker className="text-purple-400" /> Pune, Maharashtra, India</div>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {footerLinks.map((col) => (
                        <div key={col.title}>
                            <h4 className="font-heading font-semibold text-white mb-4">{col.title}</h4>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link}><a href="#" className="text-text-secondary text-sm hover:text-secondary transition-colors duration-300">{link}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-text-muted text-sm">&copy; {new Date().getFullYear()} SP Infotech. All rights reserved.</p>
                    <div className="flex items-center gap-3">
                        {socialLinks.map((social) => (
                            <a key={social.label} href={social.href} aria-label={social.label} className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-text-secondary hover:text-white hover:bg-secondary transition-all duration-300 hover:-translate-y-1">
                                <social.icon size={14} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
