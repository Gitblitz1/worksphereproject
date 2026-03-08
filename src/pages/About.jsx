import { motion } from 'framer-motion'
import { FiTarget, FiEye, FiHeart, FiUsers, FiAward, FiGlobe, FiShield, FiTrendingUp, FiZap } from 'react-icons/fi'

import { useTheme } from '../context/ThemeContext'

function About() {
    const { theme } = useTheme()
    const stats = [
        { value: '10K+', label: 'Specialists' },
        { value: '25K+', label: 'Missions Success' },
        { value: '100+', label: 'Global Hubs' },
        { value: '4.9', label: 'Network Rating' },
    ]

    const values = [
        {
            icon: FiTarget,
            title: 'Mission Sync',
            desc: 'To empower specialized field operatives by providing the definitive infrastructure for mission-critical synchronization.'
        },
        {
            icon: FiZap,
            title: 'Velocity Hub',
            desc: 'To become the world\'s most sophisticated workforce protocol, connecting elite talent with high-value opportunities instantly.'
        },
        {
            icon: FiShield,
            title: 'Core Integrity',
            desc: 'Security, precision, and global trust are the foundation of every handshake and every deployment on our network.'
        },
    ]

    return (
        <div className={`min-h-screen font-display pt-20 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-10 grayscale"></div>
                <div className="container-custom relative z-10 text-center">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                    >
                        THE BLUEPRINT
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-6xl md:text-8xl font-black mt-6 mb-10 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                    >
                        Beyond The <span className="text-slate-500">Ordinary.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-400 max-w-2xl mx-auto font-bold uppercase tracking-widest text-[12px] opacity-70 leading-relaxed"
                    >
                        WorkSphere is more than a platform; it is a global protocol designed to harmonize specialized talent with complex enterprise needs.
                    </motion.p>
                </div>
            </section>

            {/* Stats Section */}
            <section className={`py-24 rounded-[5rem] lg:rounded-[10rem] relative z-20 -mt-20 transition-colors duration-500 ${theme === 'dark' ? 'bg-white' : 'bg-slate-950'}`}>
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center group"
                            >
                                <div className={`text-4xl md:text-6xl font-black mb-4 tracking-tighter group-hover:text-blue-600 transition-colors uppercase ${theme === 'dark' ? 'text-slate-950' : 'text-white'}`}>{stat.value}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className="py-32">
                <div className="container-custom">
                    <div className="grid md:grid-cols-3 gap-12">
                        {values.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white/5 p-12 rounded-[4rem] border border-white/5 hover:border-blue-500/30 transition-all group relative overflow-hidden"
                            >
                                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-500 mb-8 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <item.icon size={32} />
                                </div>
                                <h3 className={`text-2xl font-black mb-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest leading-loose opacity-70">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className={`py-32 rounded-[5rem] lg:rounded-[10rem] transition-colors duration-500 ${theme === 'dark' ? 'bg-white' : 'bg-slate-950'}`}>
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                             <motion.span 
                                className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                            >
                                CHRONICLE
                            </motion.span>
                            <h2 className={`text-5xl lg:text-7xl font-black mt-6 mb-10 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-slate-950' : 'text-white'}`}>The Genesis.</h2>
                            <div className="space-y-8 text-slate-500 font-bold uppercase text-[12px] tracking-widest leading-loose opacity-70">
                                <p>
                                    Founded in 2024, WorkSphere emerged from a singular observation: the global workforce was fragmented, and elite talent was buried under layers of inefficiency.
                                </p>
                                <p>
                                    What started as a regional initiative in Mumbai evolved into a sophisticated synchronization engine. We moved beyond simple job matching to creating an ecosystem where "Trust as a Service" is the primary product.
                                </p>
                                <p>
                                    Today, we stand as the definitive interface for specialized field work, ensuring every project is executed with mathematical precision and unwavering quality.
                                </p>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative"
                        >
                            <div className="grid grid-cols-2 gap-6 relative z-10">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600"
                                    alt="Team work"
                                    className="rounded-[3rem] shadow-2xl border-8 border-slate-50 mt-12"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                                    alt="Meeting"
                                    className="rounded-[3rem] shadow-2xl border-8 border-slate-50"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-48 relative overflow-hidden">
                <div className="container-custom relative z-10 text-center">
                    <h2 className="text-6xl md:text-8xl font-black text-white mb-12 uppercase tracking-tight leading-none">Initiate <span className="text-blue-500">Sync.</span></h2>
                    <p className="text-slate-400 font-bold uppercase text-[12px] tracking-widest mb-16 opacity-70 italic">Join the next evolution of professional engagement.</p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link
                            to="/signup"
                            className="bg-blue-600 text-white px-12 py-6 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-slate-950 transition-all shadow-2xl shadow-blue-900/40"
                        >
                            Get Started
                        </Link>
                        <Link
                            to="/contact"
                            className="border-2 border-white/10 text-white px-12 py-6 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all backdrop-blur-xl"
                        >
                            Terminal Connect
                        </Link>
                    </div>
                </div>
                {/* Visual Detail */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[200px]"></div>
            </section>
        </div>
    )
}

export default About