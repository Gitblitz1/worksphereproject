import {
    FiUsers, FiBriefcase, FiTrendingUp, FiShield,
    FiClock, FiAward, FiCheckCircle, FiArrowRight, FiZap
} from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

function Employers() {
    const { theme } = useTheme()
    const benefits = [
        {
            icon: FiUsers,
            title: 'Access to Top Talent',
            desc: 'Connect with 10,000+ verified professionals across 50+ categories'
        },
        {
            icon: FiShield,
            title: 'Verified Professionals',
            desc: 'All workers are background-checked and verified for your safety'
        },
        {
            icon: FiClock,
            title: 'Quick Hiring',
            desc: 'Post a job and get applications within hours, not days'
        },
        {
            icon: FiAward,
            title: 'Quality Guaranteed',
            desc: 'Satisfaction guaranteed with our rating and review system'
        },
        {
            icon: FiTrendingUp,
            title: 'Cost Effective',
            desc: 'Find the right talent at competitive rates without middlemen'
        },
        {
            icon: FiBriefcase,
            title: 'Easy Management',
            desc: 'Manage all your job posts and applications from one dashboard'
        }
    ]

    const stats = [
        { value: '10,000+', label: 'Skilled Workers' },
        { value: '50+', label: 'Categories' },
        { value: '5,000+', label: 'Jobs Filled' },
        { value: '4.8', label: 'Avg Rating' }
    ]

    const steps = [
        {
            number: '01',
            title: 'Create Account',
            desc: 'Sign up as an employer in under 2 minutes'
        },
        {
            number: '02',
            title: 'Post Requirements',
            desc: 'Describe the job or service you need'
        },
        {
            number: '03',
            title: 'Get Applications',
            desc: 'Receive proposals from qualified professionals'
        },
        {
            number: '04',
            title: 'Hire & Pay',
            desc: 'Select the best candidate and complete the job'
        }
    ]

    return (
        <div className={`min-h-screen font-display transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Hero Section */}
            <section className={`py-32 relative overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent ${theme === 'dark' ? 'opacity-100' : 'opacity-50'}`}></div>
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                             <h1 className={`text-6xl md:text-8xl font-black mb-8 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                Elite <span className="text-slate-500">Talent.</span>
                            </h1>
                            <p className={`text-lg font-bold uppercase tracking-widest text-[12px] opacity-70 leading-relaxed mb-10 max-w-xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                                Access the world's most specialized workforce. Post requirements, identify elite assets, and synchronize your operations.
                            </p>
                             <div className="flex flex-col sm:flex-row gap-6">
                                <Link
                                    to="/signup?type=employer"
                                    className={`px-10 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] transition-all shadow-2xl flex items-center justify-center gap-3 ${theme === 'dark' ? 'bg-white text-slate-900 hover:bg-blue-600 hover:text-white' : 'bg-slate-900 text-white hover:bg-blue-600 transition-all'}`}
                                >
                                    Initialize Protocol <FiZap />
                                </Link>
                                <Link
                                    to="/services"
                                    className={`px-10 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] border transition-all flex items-center justify-center ${theme === 'dark' ? 'border-white/10 text-white hover:bg-white/5' : 'border-slate-200 text-slate-900 hover:bg-slate-100'}`}
                                >
                                    Browse Inventory
                                </Link>
                            </div>
                        </motion.div>
                         <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="grid grid-cols-2 gap-6"
                        >
                            {stats.map((stat, index) => (
                                <div key={index} className={`p-8 rounded-[2.5rem] border backdrop-blur-3xl transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5 text-white' : 'bg-white border-slate-100 text-slate-900 shadow-xl shadow-slate-200/50'}`}>
                                    <div className="text-3xl font-black uppercase mb-1">{stat.value}</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest opacity-40">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className={`py-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-white'}`}>
                <div className="container-custom">
                     <div className="mb-20">
                        <motion.span className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]">CAPABILITIES</motion.span>
                        <h2 className={`text-4xl md:text-6xl font-black mt-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Strategic Edge.</h2>
                    </div>

                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`p-10 rounded-[3rem] border transition-all hover:scale-105 duration-500 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-slate-50 border-slate-100'}`}
                            >
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${theme === 'dark' ? 'bg-white/5 text-blue-500' : 'bg-white text-blue-600 shadow-lg shadow-blue-200/50'}`}>
                                    <benefit.icon size={28} />
                                </div>
                                <h3 className={`text-xl font-black mb-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{benefit.title}</h3>
                                <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className={`py-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
                <div className="container-custom">
                    <div className="mb-20 text-right">
                        <motion.span className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]">WORKFLOW</motion.span>
                        <h2 className={`text-4xl md:text-6xl font-black mt-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Operational Sync.</h2>
                    </div>

                     <div className="grid md:grid-cols-4 gap-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative group"
                            >
                                <div className="text-7xl font-black text-blue-500/10 mb-6 group-hover:text-blue-500/20 transition-colors">
                                    {step.number}
                                </div>
                                <h3 className={`text-xl font-black mb-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{step.title}</h3>
                                <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">{step.desc}</p>
                                {index < steps.length - 1 && (
                                    <div className={`hidden md:block absolute top-10 -right-6 w-12 h-[1px] ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}></div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className={`py-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-white'}`}>
                <div className="container-custom">
                    <div className="mb-20">
                        <motion.span className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]">INTEL</motion.span>
                        <h2 className={`text-4xl md:text-6xl font-black mt-4 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Field Reports.</h2>
                    </div>

                     <div className="grid md:grid-cols-3 gap-10">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`p-10 rounded-[3rem] border transition-all ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-slate-50 border-slate-100 shadow-xl shadow-slate-200/50'}`}
                            >
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-blue-500/20">
                                        <img
                                            src={`https://images.unsplash.com/photo-${i === 1 ? '1500648767791-00dcc994a43e?w=100' : i === 2 ? '1494790108377-be9c29b29330?w=100' : '1507003211169-0a1dd7228f2d?w=100'}`}
                                            alt="Client"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className={`font-black uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Client Identity {i}</h4>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Sector {i} Lead</p>
                                    </div>
                                </div>
                                <p className={`text-[12px] font-bold uppercase tracking-widest leading-relaxed italic ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                                    "WorkSphere has transformed how we hire. We found amazing professionals
                                    for our projects quickly and easily. Highly recommended!"
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 relative overflow-hidden bg-blue-600">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-transparent"></div>
                <div className="container-custom relative z-10 text-center">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tight text-white">Scale Your <span className="text-blue-200">Operations.</span></h2>
                    <p className="text-lg font-bold uppercase tracking-widest text-[12px] text-blue-100 opacity-90 max-w-2xl mx-auto mb-12">
                        Join the elite hierarchy of global businesses leveraging the WorkSphere infrastructure.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link
                            to="/signup?type=employer"
                            className="bg-white text-blue-600 px-10 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] hover:bg-slate-900 hover:text-white transition-all shadow-2xl"
                        >
                            Initialize Recruitment
                        </Link>
                        <Link
                            to="/contact"
                            className="border-2 border-white/30 text-white px-10 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-blue-600 transition-all"
                        >
                            Contact High Command
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Employers