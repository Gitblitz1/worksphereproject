import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { jobsData } from '../data/jobsData'
import Card from '../components/Card'
import { FiSearch, FiFilter, FiMapPin, FiBriefcase, FiDollarSign, FiZap } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

function Jobs() {
    const { theme } = useTheme()
    const [jobs, setJobs] = useState([])
    const [filteredJobs, setFilteredJobs] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedLocation, setSelectedLocation] = useState('all')
    const [selectedType, setSelectedType] = useState('all')
    const [salaryRange, setSalaryRange] = useState([0, 200000])
    const [sortBy, setSortBy] = useState('date')
    const [showFilters, setShowFilters] = useState(false)

    const categories = ['all', ...new Set(jobsData.map(j => j.category))]
    const locations = ['all', ...new Set(jobsData.map(j => j.location))]
    const types = ['all', 'Full-time', 'Part-time', 'Contract', 'Remote']

    useEffect(() => {
        setJobs(jobsData)
        setFilteredJobs(jobsData)
    }, [])

    useEffect(() => {
        let filtered = [...jobs]

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(job =>
                job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                job.company.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        // Apply category filter
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(job => job.category === selectedCategory)
        }

        // Apply location filter
        if (selectedLocation !== 'all') {
            filtered = filtered.filter(job => job.location === selectedLocation)
        }

        // Apply job type filter
        if (selectedType !== 'all') {
            filtered = filtered.filter(job => job.type === selectedType)
        }

        // Apply salary filter
        filtered = filtered.filter(job =>
            job.salary >= salaryRange[0] && job.salary <= salaryRange[1]
        )

        // Apply sorting
        if (sortBy === 'date') {
            filtered.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
        } else if (sortBy === 'salary-low') {
            filtered.sort((a, b) => a.salary - b.salary)
        } else if (sortBy === 'salary-high') {
            filtered.sort((a, b) => b.salary - a.salary)
        }

        setFilteredJobs(filtered)
    }, [searchTerm, selectedCategory, selectedLocation, selectedType, salaryRange, sortBy, jobs])

    return (
        <div className={`min-h-screen font-display transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
            {/* Header */}
            <section className={`py-24 relative overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-50'}`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent ${theme === 'dark' ? 'opacity-100' : 'opacity-50'}`}></div>
                <div className="container-custom relative z-10">
                    <motion.span className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]">CAREERS</motion.span>
                    <h1 className={`text-6xl md:text-8xl font-black mt-4 mb-6 uppercase tracking-tight leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        Mission <span className="text-slate-500">Postings.</span>
                    </h1>
                    <p className={`text-lg font-bold uppercase tracking-widest text-[12px] opacity-70 leading-relaxed max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        Access full-scale career opportunities. Synchronize your professional goals with global industry leaders.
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
                        <div className="grid md:grid-cols-5 gap-4">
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

                            {/* Location Filter */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Location</label>
                                <select
                                    value={selectedLocation}
                                    onChange={(e) => setSelectedLocation(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                >
                                    {locations.map(loc => (
                                        <option key={loc} value={loc}>
                                            {loc === 'all' ? 'All Locations' : loc}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Job Type Filter */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Job Type</label>
                                <select
                                    value={selectedType}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                >
                                    {types.map(type => (
                                        <option key={type} value={type}>
                                            {type === 'all' ? 'All Types' : type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Salary Range */}
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Max Salary: ₹{salaryRange[1].toLocaleString()}
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="200000"
                                    step="10000"
                                    value={salaryRange[1]}
                                    onChange={(e) => setSalaryRange([salaryRange[0], parseInt(e.target.value)])}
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
                                    <option value="date">Latest</option>
                                    <option value="salary-low">Salary: Low to High</option>
                                    <option value="salary-high">Salary: High to Low</option>
                                </select>
                            </div>
                        </div>
                    </div>

                     {/* Results Count */}
                    <div className="mt-6 flex items-center justify-between">
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Yield: {filteredJobs.length} Careers</span>
                    </div>
                </div>
            </section>

            {/* Jobs Grid */}
            <section className="container-custom py-8">
                {filteredJobs.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-600 dark:text-gray-400">No jobs found matching your criteria.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredJobs.map((job) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card item={job} type="job" />
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}

export default Jobs