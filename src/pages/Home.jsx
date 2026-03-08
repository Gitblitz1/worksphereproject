import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import { FiShield, FiTrendingUp, FiCheckCircle, FiUsers, FiMapPin, FiClock, FiArrowRight, FiZap, FiTarget, FiBox } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import { useTheme } from '../context/ThemeContext'

const Home = () => {
    const { theme } = useTheme()
    const features = [
        { 
            icon: FiShield, 
            title: 'Trusted Identity', 
            desc: 'Every specialist on our platform undergoes a rigorous background check and core verification process.',
            color: 'blue'
        },
        { 
            icon: FiZap, 
            title: 'Instant Sync', 
            desc: 'Our proprietary matching engine connects you with the highest-rated professional in your immediate sector.',
            color: 'indigo'
        },
        { 
            icon: FiTarget, 
            title: 'Precision Focus', 
            desc: 'We prioritize quality over quantity. Every mission is tracked, insured, and guaranteed for success.',
            color: 'purple'
        },
    ]

    const categories = [
        { name: 'Electrical', icon: '⚡', count: '1.2k+ Experts' },
        { name: 'Plumbing', icon: '🚰', count: '800+ Experts' },
        { name: 'Carpentry', icon: '🪚', count: '600+ Experts' },
        { name: 'Cleaning', icon: '🧹', count: '2k+ Experts' },
        { name: 'Repairing', icon: '🛠️', count: '1.5k+ Experts' },
        { name: 'Painting', icon: '🎨', count: '400+ Experts' },
    ]

    return (
        <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 overflow-hidden font-display">
            <Hero />

            {/* Features Section */}
            <section className="py-32 relative">
                <div className="container-custom">
                    <div className="text-center mb-24">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                        >
                            Infrastructure
                        </motion.span>
                        <h2 className={`text-5xl lg:text-7xl font-black mt-6 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Built for <span className="text-slate-500">Scale</span> & Velocity</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white/5 p-12 rounded-[3.5rem] border border-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all group relative overflow-hidden"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all`}>
                                    <feature.icon size={28} />
                                </div>
                                <h3 className={`text-2xl font-black mb-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{feature.title}</h3>
                                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest leading-loose opacity-70">{feature.desc}</p>
                                <div className="absolute -bottom-10 -right-10 text-white/5 text-9xl font-black select-none">{i+1}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Preview Section */}
            <section className={`py-32 rounded-[5rem] lg:rounded-[10rem] ${theme === 'dark' ? 'bg-white' : 'bg-slate-950'}`}>
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row items-center gap-24">
                        <div className="lg:w-1/2">
                            <motion.span 
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className={`${theme === 'dark' ? 'text-blue-600' : 'text-blue-400'} font-black tracking-[0.5em] uppercase text-[10px]`}
                            >
                                Ecosystem
                            </motion.span>
                            <h2 className={`text-5xl lg:text-7xl font-black mt-6 mb-8 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-slate-900' : 'text-white'}`}>Elite Specializations</h2>
                            <p className={`text-lg mb-12 uppercase tracking-widest text-[12px] font-black leading-loose opacity-70 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                                Access a global network of specialized field operatives. From emergency grid repairs to complex infrastructure maintenance.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                {categories.map((cat, i) => (
                                    <div key={i} className={`flex items-center space-x-4 p-6 rounded-[2rem] border transition-all group ${theme === 'dark' ? 'border-slate-100 hover:bg-slate-50' : 'border-white/10 hover:bg-white/5'}`}>
                                        <span className="text-3xl group-hover:scale-125 transition-transform">{cat.icon}</span>
                                        <div>
                                            <div className={`font-black uppercase text-[10px] tracking-widest ${theme === 'dark' ? 'text-slate-900' : 'text-white'}`}>{cat.name}</div>
                                            <div className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">{cat.count}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-slate-50"
                            >
                                <img 
                                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=1200" 
                                    alt="Service Professional" 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                                <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between">
                                     <div className="p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                                         <p className="text-[8px] font-black text-white uppercase tracking-widest leading-none mb-1">Authenticated Pro</p>
                                         <p className="text-lg font-black text-white tracking-tight uppercase">Specialist-001</p>
                                     </div>
                                     <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-black">4.9</div>
                                </div>
                            </motion.div>
                            {/* Abstract Detail */}
                            <div className="absolute -top-10 -right-10 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it Works Section */}
            <section className="py-32 relative text-white">
                <div className="container-custom">
                    <div className="text-center mb-24">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                        >
                            The Protocol
                        </motion.span>
                        <h2 className="text-5xl lg:text-7xl font-black mb-6 uppercase tracking-tight leading-none">Simple. <span className="text-blue-500">Secure.</span> Elite.</h2>
                        <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest opacity-60 italic">Your journey from mission request to deployment in 3 phases.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
                        {/* Connection Line */}
                        <div className="hidden md:block absolute top-[25%] left-[20%] right-[20%] h-px bg-white/10"></div>
                        
                        {[
                            { step: '01', title: 'Request Intel', desc: 'Securely submit mission parameters in our encrypted portal.' },
                            { step: '02', title: 'Sync Match', desc: 'AI analyzes and directs a top-tier specialist to your location.' },
                            { step: '03', title: 'Mission Success', desc: 'Execute project with insured payment and verified completion.' },
                        ].map((step, i) => (
                            <div key={i} className="text-center relative z-10 group">
                                <div className="w-20 h-20 bg-slate-900 border border-white/10 rounded-3xl flex items-center justify-center text-3xl font-black mx-auto mb-10 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-500 shadow-2xl">
                                    {step.step}
                                </div>
                                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{step.title}</h3>
                                <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Spacer */}
            <div className="h-24"></div>
        </div>
    )
}

export default Home