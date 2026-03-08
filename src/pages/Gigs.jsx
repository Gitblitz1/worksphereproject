import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gigsData } from '../data/gigsData'
import Card from '../components/Card'
import { FiSearch, FiFilter, FiBriefcase, FiClock, FiDollarSign, FiZap } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

function Gigs() {
    const { theme } = useTheme()
    const [gigs, setGigs] = useState([])
    const [filteredGigs, setFilteredGigs] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedLevel, setSelectedLevel] = useState('all')
    const [budgetRange, setBudgetRange] = useState([0, 200000])
    const [sortBy, setSortBy] = useState('budget-high')
    const [showFilters, setShowFilters] = useState(false)

    const categories = ['all', ...new Set(gigsData.map(g => g.category))]
    const levels = ['all', 'Beginner', 'Intermediate', 'Expert']

    useEffect(() => {
        setGigs(gigsData)
        setFilteredGigs(gigsData)
    }, [])

    useEffect(() => {
        let filtered = [...gigs]

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(gig =>
                gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                gig.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                gig.client.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        // Apply category filter
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(gig => gig.category === selectedCategory)
        }

        // Apply level filter
        if (selectedLevel !== 'all') {
            filtered = filtered.filter(gig => gig.level === selectedLevel)
        }

        // Apply budget filter
        filtered = filtered.filter(gig =>
            gig.budget >= budgetRange[0] && gig.budget <= budgetRange[1]
        )

        // Apply sorting
        if (sortBy === 'budget-low') {
            filtered.sort((a, b) => a.budget - b.budget)
        } else if (sortBy === 'budget-high') {
            filtered.sort((a, b) => b.budget - a.budget)
        } else if (sortBy === 'duration') {
            filtered.sort((a, b) => a.duration.localeCompare(b.duration))
        }

        setFilteredGigs(filtered)
    }, [searchTerm, selectedCategory, selectedLevel, budgetRange, sortBy, gigs])

    return (
        <div className={`min-h-screen font-display transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Header */}
            <section className={`py-24 relative overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent ${theme === 'dark' ? 'opacity-100' : 'opacity-50'}`}></div>
                <div className="container-custom relative z-10">
                    <motion.span className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]">PROJECTS</motion.span>
                    <h1 className={`text-6xl md:text-8xl font-black mt-4 mb-6 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        Active <span className="text-slate-500">Gigs.</span>
                    </h1>
                    <p className={`text-lg font-bold uppercase tracking-widest text-[12px] opacity-70 leading-relaxed max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        Identify high-priority project opportunities. Filter by sector, budget, and expertise parameters.
                    </p>
                </div>
            </section>

            {/* Search and Filters */}
            <section className={`sticky top-[88px] z-40 backdrop-blur-3xl border-b py-6 transition-all duration-500 ${theme === 'dark' ? 'bg-slate-950/80 border-white/5' : 'bg-white/80 border-slate-100'}`}>
                <div className="container-custom">
                    {/* Search Bar */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="flex-1 relative">
                            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                             <input
                                type="text"
                                placeholder="IDENTIFY MISSION PROFILE..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={`w-full pl-12 pr-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 font-black text-[10px] tracking-widest transition-all uppercase placeholder-slate-400 ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                            />
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="md:hidden bg-gray-200 dark:bg-gray-700 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                        >
                            <FiFilter /> Filters
                        </button>
                    </div>

                    {/* Filters */}
                    <div className={`${showFilters ? 'block' : 'hidden md:block'}`}>
                        <div className="grid md:grid-cols-4 gap-4">
                            {/* Category Filter */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Category</label>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>
                                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Experience Level */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Experience Level</label>
                                <select
                                    value={selectedLevel}
                                    onChange={(e) => setSelectedLevel(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                >
                                    {levels.map(level => (
                                        <option key={level} value={level}>
                                            {level === 'all' ? 'All Levels' : level}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Budget Range */}
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Max Budget: ₹{budgetRange[1].toLocaleString()}
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="200000"
                                    step="5000"
                                    value={budgetRange[1]}
                                    onChange={(e) => setBudgetRange([budgetRange[0], parseInt(e.target.value)])}
                                    className="w-full"
                                />
                            </div>

                            {/* Sort By */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Sort By</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                >
                                    <option value="budget-high">Budget: High to Low</option>
                                    <option value="budget-low">Budget: Low to High</option>
                                    <option value="duration">Duration</option>
                                </select>
                            </div>
                        </div>
                    </div>

                     {/* Results Count */}
                    <div className="mt-6 flex items-center justify-between">
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Yield: {filteredGigs.length} Gigs</span>
                    </div>
                </div>
            </section>

            {/* Gigs Grid */}
            <section className="container-custom py-8">
                {filteredGigs.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-600 dark:text-gray-400">No gigs found matching your criteria.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredGigs.map((gig) => (
                            <motion.div
                                key={gig.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card item={gig} type="gig" />
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}

export default Gigs