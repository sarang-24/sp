import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const SplashScreen = ({ onComplete }) => {
    const [phase, setPhase] = useState('logo')

    useEffect(() => {
        const t1 = setTimeout(() => setPhase('text'), 700)
        const t2 = setTimeout(() => setPhase('exit'), 2200)
        const t3 = setTimeout(() => onComplete(), 3000)
        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
    }, [onComplete])

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
            style={{ backgroundColor: '#0B0F19' }}
            animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
            {/* Glow bg */}
            <motion.div
                className="absolute w-[500px] h-[500px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)',
                    top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.4, 1.2] }}
                transition={{ duration: 1.8, ease: 'easeOut' }}
            />

            {/* Logo */}
            <motion.div
                className="relative z-10 mb-6"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 14 }}
            >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center"
                    style={{ boxShadow: '0 0 60px rgba(37,99,235,0.3)' }}>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.8rem', color: 'white' }}>SP</span>
                </div>
            </motion.div>

            {/* Text */}
            <motion.div
                className="relative z-10 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={phase !== 'logo' ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
            >
                <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '2rem', color: 'white', marginBottom: '0.5rem' }}>
                    SP <span className="gradient-text">Infotech</span>
                </h1>
                <p style={{ color: '#9CA3AF', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase' }}>
                    Building Digital Futures
                </p>
            </motion.div>

            {/* Loading bar */}
            <motion.div
                className="relative z-10 mt-10 overflow-hidden"
                style={{ width: '12rem', height: '3px', borderRadius: '999px', backgroundColor: '#1F2937' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
            >
                <motion.div
                    style={{ height: '100%', borderRadius: '999px', background: 'linear-gradient(90deg, #2563EB, #00C896)' }}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
                />
            </motion.div>
        </motion.div>
    )
}

export default SplashScreen
