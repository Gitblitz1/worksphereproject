import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiArrowRight, FiCheckCircle, FiShield, FiBriefcase, FiUsers } from 'react-icons/fi'
import toast from 'react-hot-toast'

function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'customer'
    })
    const [loading, setLoading] = useState(false)
    const { signup } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await signup(formData.email, formData.password, {
                name: formData.name,
                role: formData.role
            })
            toast.success('Registration successful. Welcome to the network.')
            if (formData.role === 'worker') navigate('/worker')
            else navigate('/dashboard')
        } catch (error) {
            toast.error('Identity registration failed.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex font-display">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
                
                <div className="relative z-10 max-w-lg p-12">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center font-black text-white text-4xl mb-10 shadow-2xl">W</div>
                        <h1 className="text-6xl font-black text-white mb-8 tracking-tight uppercase leading-none">The Future Of <span className="text-indigo-500">Work</span> Is Here.</h1>
                        <p className="text-slate-400 font-bold text-lg mb-12 uppercase tracking-widest leading-relaxed">Join 10,000+ top-tier professionals and modern households.</p>
                        
                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
                                <h4 className="text-white font-black text-2xl mb-1">25K+</h4>
                                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Missions Done</p>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl">
                                <h4 className="text-white font-black text-2xl mb-1">4.9/5</h4>
                                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Trust Rating</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 bg-white flex items-center justify-center p-8 lg:p-24">
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-md w-full">
                    <div className="mb-12">
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tight mb-2">Build Your Identity</h2>
                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest leading-none opacity-70">Securing your professional hub</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Full Identity Name</label>
                            <div className="relative">
                                <FiUser className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    type="text" required value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full pl-16 pr-8 py-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-indigo-500 font-bold text-slate-800 transition-all"
                                    placeholder="John Specialist Doe"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Registry E-Mail</label>
                            <div className="relative">
                                <FiMail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    type="email" required value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full pl-16 pr-8 py-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-indigo-500 font-bold text-slate-800 transition-all"
                                    placeholder="specialist@worksphere.ai"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Access Code</label>
                            <div className="relative">
                                <FiLock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    type="password" required value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                    className="w-full pl-16 pr-8 py-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-indigo-500 font-bold text-slate-800 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Select Your Sector</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button type="button" onClick={() => setFormData({...formData, role: 'customer'})}
                                    className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${formData.role === 'customer' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'}`}>
                                    <FiUsers size={24} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Customer</span>
                                </button>
                                <button type="button" onClick={() => setFormData({...formData, role: 'worker'})}
                                    className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${formData.role === 'worker' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'}`}>
                                    <FiBriefcase size={24} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Specialist</span>
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-green-600 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-slate-200 group">
                            {loading ? <span className="animate-spin w-6 h-6 border-4 border-white border-t-transparent rounded-full" /> : <>Register Identity <FiArrowRight className="group-hover:translate-x-2 transition-transform" /></>}
                        </button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-slate-50 text-center">
                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                            Authorized Specialist?{' '}
                            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-black">Initiate Session</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Signup
