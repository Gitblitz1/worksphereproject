import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiMenu, FiX, FiChevronDown, FiUser, FiLogOut, FiTool, FiShield, FiArrowRight, FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)
    const { user, userData, logout, isAdmin, isWorker } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleLogout = async () => {
        await logout()
        setProfileOpen(false)
        navigate('/')
    }

    const navLinks = [
        { name: 'Network', path: '/' },
        { name: 'Solutions', path: '/services' },
        { name: 'Jobs', path: '/jobs' },
        { name: 'Gigs', path: '/gigs' },
        { name: 'Employers', path: '/employers' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ]

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
            <div className="container-custom">
                <div className={`flex justify-between items-center rounded-[2rem] px-8 py-4 shadow-2xl transition-all border border-white/10 ${theme === 'dark' ? 'bg-slate-900' : 'bg-white border-slate-200'}`}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white text-xl group-hover:rotate-12 transition-transform">W</div>
                        <span className={`text-xl font-black uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>WorkSphere</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-10">
                        {navLinks.map(link => (
                            <Link key={link.path} to={link.path}
                                className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:text-blue-500 ${location.pathname === link.path ? 'text-blue-500' : theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-6">
                        {user ? (
                            <div className="relative">
                                <button onClick={() => setProfileOpen(!profileOpen)}
                                    className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all border ${theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}>
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-black uppercase">
                                        {userData?.name?.charAt(0) || 'U'}
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest hidden sm:block ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                        {userData?.name?.split(' ')[0] || 'Member'}
                                    </span>
                                    <FiChevronDown size={14} className="text-slate-500 transition-transform" />
                                </button>

                                <AnimatePresence>
                                    {profileOpen && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className={`absolute right-0 mt-4 w-64 rounded-3xl shadow-2xl border overflow-hidden z-50 p-2 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-100'}`}
                                        >
                                            <div className={`px-6 py-6 border-b ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                                                <div className={`text-xs font-black uppercase tracking-tight truncate ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{userData?.name || 'Authorized User'}</div>
                                                <div className="text-[10px] text-slate-500 font-bold truncate mt-1">{user.email}</div>
                                                <div className="mt-4 inline-flex items-center px-3 py-1 bg-blue-600/10 text-blue-500 text-[8px] font-black uppercase tracking-widest rounded-full border border-blue-500/20">
                                                    {userData?.role || 'Guest'} Access
                                                </div>
                                            </div>
                                            
                                            <div className="p-2 space-y-1">
                                                <Link to={isAdmin ? '/admin' : isWorker ? '/worker' : '/dashboard'} 
                                                    onClick={() => setProfileOpen(false)}
                                                    className={`flex items-center justify-between px-4 py-3 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all ${theme === 'dark' ? 'text-slate-300 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                                                    <span>Mission Control</span>
                                                    <FiArrowRight />
                                                </Link>
                                                <button onClick={handleLogout}
                                                    className={`w-full flex items-center justify-between px-4 py-3 text-[10px] font-black uppercase tracking-widest text-red-400 rounded-2xl transition-all ${theme === 'dark' ? 'hover:bg-red-400/5' : 'hover:bg-red-50'}`}>
                                                    <span>Terminate</span>
                                                    <FiLogOut />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className={`text-[10px] font-black uppercase tracking-widest transition-colors ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Login</Link>
                                <Link to="/signup" className="hidden sm:flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20">
                                    Join Network <FiArrowRight />
                                </Link>
                            </div>
                        )}

                        {/* Theme Toggle */}
                        <button onClick={toggleTheme} 
                            className={`p-3 rounded-xl border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-slate-100'}`}>
                            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
                        </button>

                        {/* Mobile toggle */}
                        <button onClick={() => setIsOpen(!isOpen)} className={`lg:hidden p-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`lg:hidden mt-4 rounded-[2rem] border overflow-hidden overflow-y-auto max-h-[70vh] shadow-2xl transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-100'}`}
                        >
                            <div className="p-8 space-y-6">
                                {navLinks.map(link => (
                                    <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)}
                                        className={`block text-lg font-black uppercase tracking-widest transition-all ${location.pathname === link.path ? 'text-blue-500' : theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                                        {link.name}
                                    </Link>
                                ))}
                                {!user && (
                                    <Link to="/signup" onClick={() => setIsOpen(false)} className="flex items-center justify-between bg-blue-600 text-white p-6 rounded-2xl font-black uppercase tracking-widest text-sm">
                                        Join Network <FiArrowRight />
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    )
}

export default Navbar
