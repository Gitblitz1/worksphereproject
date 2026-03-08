import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiShield, FiStar, FiCheck, FiZap, FiTarget } from 'react-icons/fi'

import { useTheme } from '../context/ThemeContext'

const Hero = () => {
    const { theme } = useTheme()
    return (
        <div className={`relative min-h-screen flex items-center overflow-hidden transition-colors duration-500 pt-20 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Background Texture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-10 grayscale"></div>
                <div className={`absolute inset-0 bg-gradient-to-b transition-colors duration-500 ${theme === 'dark' ? 'from-slate-950 via-slate-950/90 to-slate-950' : 'from-slate-50 via-slate-50/90 to-slate-50'}`}></div>
            </div>

            {/* Radiant Orbs */}
            <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>

            <div className="container-custom relative z-10 w-full">
                <div className="max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 rounded-full px-6 py-2 mb-10 backdrop-blur-xl">
                            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
                            <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">System v2.0 Operational</span>
                        </div>
                        
                        <h1 className={`text-6xl lg:text-9xl font-black leading-[0.9] mb-12 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                            Command Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">Career Hub.</span>
                        </h1>
                        
                        <p className="text-xl lg:text-2xl text-slate-400 mb-16 leading-relaxed max-w-2xl font-bold uppercase tracking-widest text-[12px] opacity-70">
                            The definitive platform for global workforce synchronization. Connect with elite specialized talent or secure your next high-value mission.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 mb-20">
                            <Link 
                                to="/signup" 
                                className="px-12 py-6 bg-blue-600 hover:bg-white hover:text-slate-950 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-blue-900/40 transition-all flex items-center justify-center space-x-3 group"
                            >
                                <span>Initialize Onboarding</span>
                                <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                            <Link 
                                to="/about" 
                                className="px-12 py-6 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-[2rem] font-black uppercase tracking-widest text-xs backdrop-blur-xl transition-all text-center flex items-center justify-center gap-3"
                            >
                                <FiTarget size={18} className="text-blue-500" /> Discover Core
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-12 border-t border-white/10">
                            {[
                                { label: 'Active Specialists', value: '10K+', icon: FiStar },
                                { label: 'Missions Success', value: '25K+', icon: FiZap },
                                { label: 'Sync Security', value: '100%', icon: FiShield },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center space-x-5 group">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 text-blue-500 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                        <stat.icon size={22} />
                                    </div>
                                     <div>
                                        <div className={`font-black text-3xl tracking-tight mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{stat.value}</div>
                                        <div className="text-slate-500 text-[8px] font-black uppercase tracking-[0.3em]">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/20 flex flex-col items-center gap-3"
            >
                <div className="w-px h-12 bg-gradient-to-b from-blue-600 to-transparent"></div>
                <span className="text-[8px] font-black uppercase tracking-[0.5em]">Scroll</span>
            </motion.div>
        </div>
    )
}

export default Hero