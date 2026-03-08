import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { servicesData } from '../data/servicesData'
import Card from '../components/Card'
import { FiSearch, FiFilter, FiMapPin, FiStar, FiDollarSign, FiZap, FiChevronDown, FiX } from 'react-icons/fi'

import { useTheme } from '../context/ThemeContext'

function Services() {
    const { theme } = useTheme()
    const [services, setServices] = useState([])
    const [filteredServices, setFilteredServices] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedLocation, setSelectedLocation] = useState('all')
    const [sortBy, setSortBy] = useState('rating')
    const [showFilters, setShowFilters] = useState(false)

    const categories = ['all', ...new Set(servicesData.map(s => s.category))]
    const locations = ['all', ...new Set(servicesData.map(s => s.location))]

    useEffect(() => {
        setServices(servicesData)
        setFilteredServices(servicesData)
    }, [])

    useEffect(() => {
        let filtered = [...services]
        if (searchTerm) {
            filtered = filtered.filter(service =>
                service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                service.description.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }
        if (selectedCategory !== 'all') filtered = filtered.filter(service => service.category === selectedCategory)
        if (selectedLocation !== 'all') filtered = filtered.filter(service => service.location === selectedLocation)

        if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating)
        else if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price)
        else if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price)

        setFilteredServices(filtered)
    }, [searchTerm, selectedCategory, selectedLocation, sortBy, services])

    return (
        <div className={`min-h-screen font-display pt-20 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Header Area */}
            <section className={`py-32 relative overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent ${theme === 'dark' ? 'opacity-100' : 'opacity-50'}`}></div>
                <div className="container-custom relative z-10">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                    >
                        SOLUTIONS
                    </motion.span>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-6xl md:text-8xl font-black mt-6 mb-8 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                    >
                        Global <span className="text-slate-500">Inventory.</span>
                    </motion.h1>
                    <p className="text-lg text-slate-400 max-w-2xl font-bold uppercase tracking-widest text-[12px] opacity-70 leading-relaxed">
                        Access the most comprehensive registry of specialized talent. Every asset is verified, rated, and ready for deployment.
                    </p>
                </div>
                {/* Visual Accent */}
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>
            </section>

            {/* Filter Bar */}
            <section className={`sticky top-[88px] z-40 backdrop-blur-3xl border-b py-6 transition-all duration-500 ${theme === 'dark' ? 'bg-slate-950/80 border-white/5' : 'bg-white/80 border-slate-100'}`}>
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                        {/* Search Input */}
                        <div className="w-full lg:max-w-md relative group">
                            <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="IDENTIFY MISSION PROFILE..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={`w-full pl-16 pr-8 py-4 rounded-[1.5rem] border outline-none focus:border-blue-500 font-black text-[10px] tracking-widest transition-all uppercase placeholder-slate-400 ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                            />
                        </div>

                        {/* Desktop Filters */}
                        <div className="hidden lg:flex items-center gap-4">
                            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-transparent hover:border-slate-200 transition-all">
                                <span className="text-[8px] font-black text-slate-400 tracking-widest uppercase">Sector:</span>
                                <select 
                                    value={selectedCategory} 
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-widest text-slate-900 cursor-pointer"
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>

                            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-transparent hover:border-slate-200 transition-all">
                                <span className="text-[8px] font-black text-slate-400 tracking-widest uppercase">Location:</span>
                                <select 
                                    value={selectedLocation} 
                                    onChange={(e) => setSelectedLocation(e.target.value)}
                                    className="bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-widest text-slate-900 cursor-pointer"
                                >
                                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                                </select>
                            </div>

                             <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                                <span className={`text-[8px] font-black tracking-widest uppercase ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Priority:</span>
                                <select 
                                    value={sortBy} 
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className={`bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-widest cursor-pointer ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                                >
                                    <option value="rating">Rating Matrix</option>
                                    <option value="price-low">Value Flow: Low</option>
                                    <option value="price-high">Value Flow: High</option>
                                </select>
                            </div>
                        </div>

                        {/* Mobile Filter Toggle */}
                         <button 
                            onClick={() => setShowFilters(!showFilters)}
                            className={`lg:hidden w-full flex items-center justify-between px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all ${theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'}`}
                        >
                            <span>Filter Sync</span>
                            <FiFilter />
                        </button>
                    </div>
                </div>
            </section>

            {/* Results Grid */}
            <main className="container-custom py-24">
                <div className="flex items-center justify-between mb-12">
                    <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">IDENTIFIED ASSETS</h3>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{filteredServices.length} Results Total</span>
                </div>

                 {filteredServices.length === 0 ? (
                    <div className={`py-48 text-center rounded-[4rem] border-2 border-dashed ${theme === 'dark' ? 'bg-slate-900/50 border-white/5' : 'bg-white border-slate-100'}`}>
                        <div className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-50'}`}>
                            <FiX size={40} className="text-slate-500" />
                        </div>
                        <h2 className={`text-2xl font-black uppercase ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>No Assets Found</h2>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Adjust your parameters for next search sweep.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredServices.map((service, i) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                viewport={{ once: true }}
                                className="group relative"
                            >
                                <Card item={service} type="service" />
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>

            {/* Final CTA Strip */}
            <div className="bg-slate-900 py-16">
                 <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                     <div>
                         <h4 className="text-white font-black uppercase text-xl tracking-tight">Need a Bespoke Solution?</h4>
                         <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1 italic">Our elite strategists are ready to construct your custom mission plan.</p>
                     </div>
                     <button className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-slate-900 transition-all flex items-center gap-3">
                        Initiate Consultation <FiZap />
                     </button>
                 </div>
            </div>
        </div>
    )
}

export default Services