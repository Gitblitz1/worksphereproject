import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiAlertTriangle } from 'react-icons/fi'

function NotFound() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center">
            <div className="relative">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
                
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10"
                >
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-white/5 border border-white/10 rounded-3xl text-blue-500 mb-10">
                        <FiAlertTriangle size={48} />
                    </div>
                    
                    <h1 className="text-8xl md:text-9xl font-black text-white mb-6 uppercase tracking-tighter">404</h1>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-400 uppercase tracking-tight mb-8">Mission Aborted: Page <span className="text-red-500">Not Found</span></h2>
                    
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em] max-w-md mx-auto mb-12 leading-loose">
                        The requested coordinates are currently outside our operative perimeter. Please return to mission control.
                    </p>
                    
                    <Link to="/" className="inline-flex items-center gap-3 px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/40">
                        <FiArrowLeft /> Return to Base
                    </Link>
                </motion.div>
                
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
            </div>
        </div>
    )
}

export default NotFound
