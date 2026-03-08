import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiLogIn, FiEye, FiEyeOff, FiArrowRight, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPass, setShowPass] = useState(false)
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const { role } = await login(email, password)
            toast.success('Secure entry authorized.')
            if (role === 'admin') navigate('/admin', { replace: true })
            else if (role === 'worker') navigate('/worker', { replace: true })
            else navigate('/dashboard', { replace: true })
        } catch (error) {
            toast.error('Identity verification failed.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex font-display">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888941293-1e8fbf3ef01b?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-40"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent"></div>
                
                <div className="relative z-10 max-w-lg p-12">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <div className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center font-black text-white text-4xl mb-10 shadow-2xl">W</div>
                        <h1 className="text-6xl font-black text-white mb-8 tracking-tight uppercase leading-none">Access The <span className="text-blue-500">Elite</span> Network.</h1>
                        <p className="text-slate-400 font-bold text-lg mb-12 uppercase tracking-widest leading-relaxed">Enterprise-grade workforce management starts here.</p>
                        
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-white font-black uppercase text-[10px] tracking-widest bg-white/5 border border-white/10 p-4 rounded-2xl w-fit backdrop-blur-xl">
                                <FiShield className="text-blue-500" size={18} /> Role-Based Security Enabled
                            </div>
                        </div>
                    </motion.div>
                </div>
                
                <div className="absolute bottom-12 left-12 text-slate-500 text-[10px] font-black uppercase tracking-[0.5em]">WorkSphere v2.0 // Terminal</div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 bg-white flex items-center justify-center p-8 lg:p-24">
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-md w-full">
                    <div className="mb-12">
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tight mb-2">Identify Yourself</h2>
                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest leading-none opacity-70">Securing your professional hub</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Registry E-Mail</label>
                            <div className="relative">
                                <FiMail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    type="email" required value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-16 pr-8 py-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold text-slate-800 transition-all"
                                    placeholder="operator@worksphere.ai"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Access Code</label>
                            <div className="relative">
                                <FiLock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                                <input
                                    type={showPass ? 'text' : 'password'} required value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-16 pr-16 py-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold text-slate-800 transition-all"
                                    placeholder="••••••••"
                                />
                                <button type="button" onClick={() => setShowPass(!showPass)}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-900 transition-colors">
                                    {showPass ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-blue-600 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-slate-200 group">
                            {loading ? <span className="animate-spin w-6 h-6 border-4 border-white border-t-transparent rounded-full" /> : <>Initiate Session <FiArrowRight className="group-hover:translate-x-2 transition-transform" /></>}
                        </button>
                    </form>

                    <div className="mt-16 pt-8 border-t border-slate-50 text-center">
                        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                            New Specialist?{' '}
                            <Link to="/signup" className="text-blue-600 hover:text-blue-700 font-black">Join The Network</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Login
