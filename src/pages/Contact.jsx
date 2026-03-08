import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiMessageSquare, FiGlobe, FiClock, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'

import { useTheme } from '../context/ThemeContext'

function Contact() {
    const { theme } = useTheme()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [sending, setSending] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSending(true)
        setTimeout(() => {
            toast.success('Inquiry successfully transmitted to HQ.')
            setFormData({ name: '', email: '', subject: '', message: '' })
            setSending(false)
        }, 1500)
    }

    const contactInfo = [
        {
            icon: FiMail,
            label: 'Electronic Mail',
            value: 'ops@worksphere.global',
            color: 'blue'
        },
        {
            icon: FiPhone,
            label: 'Direct Line',
            value: '+1 (800) WORKS-00',
            color: 'indigo'
        },
        {
            icon: FiMapPin,
            label: 'Headquarters',
            value: 'Silicon Valley, CA, USA',
            color: 'purple'
        },
    ]

    return (
        <div className={`min-h-screen font-display pt-20 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Header */}
            <section className="py-24 relative overflow-hidden">
                <div className="container-custom relative z-10 text-center">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                    >
                        COMMUNICATIONS
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-6xl md:text-8xl font-black mt-6 mb-10 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                    >
                        Direct <span className="text-slate-500">Access.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-400 max-w-2xl mx-auto font-bold uppercase tracking-widest text-[12px] opacity-70 leading-relaxed"
                    >
                        Establish a secure connection with our global operations center. We prioritize every transmission with expert precision.
                    </motion.p>
                </div>
            </section>

            <section className="pb-32">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Info Column */}
                        <div className="lg:w-1/3 space-y-8">
                            <div className="bg-white/5 p-12 rounded-[4rem] border border-white/5 space-y-12 h-full">
                                {contactInfo.map((item, i) => (
                                    <div key={i} className="flex items-start gap-6 group hover:translate-x-2 transition-transform">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`}>
                                            <item.icon size={24} />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 italic">{item.label}</div>
                                             <div className={`font-black uppercase text-sm tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.value}</div>
                                        </div>
                                    </div>
                                ))}
                                
                                <div className="pt-12 border-t border-white/5">
                                    <div className="flex items-center gap-4 text-blue-500 font-black uppercase text-[10px] tracking-widest bg-blue-600/10 p-4 rounded-2xl">
                                        <FiShield size={18} /> Secure Encryption Enabled
                                    </div>
                                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-loose mt-8 italic">
                                        *All communications are archived for quality assurance and network security.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="lg:w-2/3">
                            <form onSubmit={handleSubmit} className={`p-12 lg:p-20 rounded-[4.5rem] shadow-2xl space-y-10 group relative overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-white' : 'bg-slate-900'}`}>
                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className={`text-[10px] font-black uppercase tracking-widest ml-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Specialist Name</label>
                                        <input
                                            required type="text" value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className={`w-full px-8 py-6 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold transition-all ${theme === 'dark' ? 'bg-slate-50' : 'bg-slate-800 text-white placeholder:text-slate-500'}`}
                                            placeholder="Identity Name"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={`text-[10px] font-black uppercase tracking-widest ml-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Registry E-Mail</label>
                                        <input
                                            required type="email" value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            className={`w-full px-8 py-6 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold transition-all ${theme === 'dark' ? 'bg-slate-50' : 'bg-slate-800 text-white placeholder:text-slate-500'}`}
                                            placeholder="Email Terminal"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className={`text-[10px] font-black uppercase tracking-widest ml-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Inquiry Vector</label>
                                    <input
                                        required type="text" value={formData.subject}
                                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                        className={`w-full px-8 py-6 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold transition-all ${theme === 'dark' ? 'bg-slate-50' : 'bg-slate-800 text-white placeholder:text-slate-500'}`}
                                        placeholder="Subject Context"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className={`text-[10px] font-black uppercase tracking-widest ml-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Intel Transmission</label>
                                    <textarea
                                        required rows="6" value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        className={`w-full px-8 py-8 rounded-[3rem] border border-transparent outline-none focus:border-blue-500 font-bold transition-all resize-none ${theme === 'dark' ? 'bg-slate-50' : 'bg-slate-800 text-white placeholder:text-slate-500'}`}
                                        placeholder="Detailed Transmission..."
                                    ></textarea>
                                </div>

                                <button type="submit" disabled={sending}
                                    className={`w-full py-8 rounded-[2.5rem] font-black uppercase tracking-widest text-xs transition-all shadow-2xl flex items-center justify-center gap-4 group ${theme === 'dark' ? 'bg-slate-900 text-white hover:bg-blue-600' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                                    {sending ? <span className="animate-spin w-6 h-6 border-4 border-white border-t-transparent rounded-full" /> : <>Transmit Identity <FiSend className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" /></>}
                                </button>
                                
                                {/* Background Detail */}
                                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700 ${theme === 'dark' ? 'bg-slate-50' : 'bg-slate-800'}`}></div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
