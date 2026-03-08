import { Link } from 'react-router-dom'
import {
    FiFacebook, FiTwitter, FiLinkedin, FiInstagram,
    FiMail, FiPhone, FiMapPin, FiGithub, FiArrowRight
} from 'react-icons/fi'

import { useTheme } from '../context/ThemeContext'

function Footer() {
    const { theme } = useTheme()
    const currentYear = new Date().getFullYear()

    return (
        <footer className={`pt-24 pb-12 font-display transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950 text-slate-400' : 'bg-slate-50 text-slate-600'}`}>
            <div className="container-custom">
                {/* Upper Footer - CTA */}
                <div className="bg-blue-600 rounded-[3rem] p-12 lg:p-20 mb-24 flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden group shadow-2xl shadow-blue-500/20">
                    <div className="relative z-10 max-w-xl">
                        <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 uppercase tracking-tight leading-none">Ready to amplify your potential?</h2>
                        <p className="text-blue-100 font-bold text-lg mb-0 uppercase tracking-widest text-[10px] opacity-70">Join the elite network of developers and professionals.</p>
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row gap-4">
                        <Link to="/signup" className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-2xl transition-all flex items-center gap-3">
                            Get Started <FiArrowRight />
                        </Link>
                        <Link to="/contact" className="px-10 py-5 bg-blue-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-800 transition-all border border-blue-500/30">
                            Book Consultation
                        </Link>
                    </div>
                    {/* Background Detail */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand */}
                    <div className="space-y-8">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl transition-all ${theme === 'dark' ? 'bg-white text-slate-950 hover:bg-blue-600 hover:text-white' : 'bg-slate-900 text-white hover:bg-blue-600'}`}>W</div>
                            <span className={`text-xl font-black uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>WorkSphere</span>
                        </Link>
                        <p className="text-[10px] font-black uppercase tracking-widest leading-loose opacity-60">
                            The enterprise-grade infrastructure for global workforce synchronization. Empowering the next generation of specialized talent.
                        </p>
                        <div className="flex space-x-6">
                             {[FiFacebook, FiTwitter, FiLinkedin, FiInstagram].map((Icon, i) => (
                                <a key={i} href="#" className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-500 ${theme === 'dark' ? 'border-white/10 hover:bg-white hover:text-slate-950' : 'border-slate-200 hover:bg-slate-900 hover:text-white'}`}>
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                     {/* Links */}
                    <div>
                        <h4 className={`text-[10px] font-black uppercase tracking-[0.3em] mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Navigation</h4>
                        <ul className="space-y-4">
                            {['About', 'Services', 'Jobs', 'Contact', 'Press'].map(item => (
                                <li key={item}>
                                     <Link to={`/${item.toLowerCase()}`} className={`text-[10px] font-black uppercase tracking-widest hover:translate-x-2 transition-all inline-block ${theme === 'dark' ? 'hover:text-white text-slate-400' : 'hover:text-slate-900 text-slate-600'}`}>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                     {/* Support */}
                    <div>
                        <h4 className={`text-[10px] font-black uppercase tracking-[0.3em] mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Support Hub</h4>
                        <ul className="space-y-4">
                            {['Help Center', 'FAQs', 'Privacy Protocol', 'Terms', 'Security'].map(item => (
                                <li key={item}>
                                     <a href="#" className={`text-[10px] font-black uppercase tracking-widest hover:translate-x-2 transition-all inline-block ${theme === 'dark' ? 'hover:text-white text-slate-400' : 'hover:text-slate-900 text-slate-600'}`}>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                     {/* Contact */}
                    <div>
                        <h4 className={`text-[10px] font-black uppercase tracking-[0.3em] mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Base Of Ops</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <FiMail className="mt-1 text-blue-500" />
                                <div className="text-[10px] font-black uppercase tracking-widest leading-none">
                                     <span className="text-slate-500 block mb-1">Electronic Mail</span>
                                    <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>ops@worksphere.global</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <FiPhone className="mt-1 text-blue-500" />
                                <div className="text-[10px] font-black uppercase tracking-widest leading-none">
                                     <span className="text-slate-500 block mb-1">Direct Comms</span>
                                    <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>+1 (800) WORKS-00</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <FiMapPin className="mt-1 text-blue-500" />
                                <div className="text-[10px] font-black uppercase tracking-widest leading-loose">
                                     <span className="text-slate-500 block mb-1">Headquarters</span>
                                    <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>Silicon Valley, CA<br/>Earth, Solar System</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">
                        WorkSphere © {currentYear} // Global Registry Authorized
                    </p>
                    <div className="flex items-center gap-8">
                        <a href="https://github.com/asifjamilahmad" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">
                            <FiGithub className="text-blue-500" size={16} /> Engineering by Asif Jamil Ahmad
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer