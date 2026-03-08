import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiFilter, FiStar, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { getServices } from '../../services/firebase'

const BrowseServices = () => {
    const [services, setServices] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')

    const categories = ['All', 'Electrician', 'Plumber', 'Carpenter', 'Cleaner', 'Painter', 'AC Repair']

    useEffect(() => {
        const fetchServices = async () => {
            try {
                // In a real app, we fetch from Firestore. 
                // For now, if collection is empty, we use some dummy data for UI demo
                const data = await getServices()
                if (data.length > 0) {
                    setServices(data)
                } else {
                    setServices([
                        { id: '1', name: 'Elite Electrical Solutions', category: 'Electrician', rating: 4.9, location: 'New York, NY', price: '$50/hr', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400' },
                        { id: '2', name: 'Master Plumbers Co.', category: 'Plumber', rating: 4.8, location: 'Brooklyn, NY', price: '$45/hr', image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400' },
                        { id: '3', name: 'Sparkle Cleaners', category: 'Cleaner', rating: 4.7, location: 'Queens, NY', price: '$30/hr', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400' },
                        { id: '4', name: 'Precision Woodworks', category: 'Carpenter', rating: 5.0, location: 'Manhattan, NY', price: '$55/hr', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400' },
                    ])
                }
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchServices()
    }, [])

    const filteredServices = services.filter(service => {
        const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Browse Services</h1>
                        <p className="text-slate-500 mt-1">Find the best professionals for your needs</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <input 
                                type="text"
                                placeholder="Search services..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64 transition-all"
                            />
                        </div>
                        <div className="relative">
                            <FiFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <select 
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="pl-12 pr-10 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white cursor-pointer transition-all"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredServices.map((service, i) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
                            >
                                <div className="h-48 relative overflow-hidden">
                                    <img 
                                        src={service.image} 
                                        alt={service.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-slate-900 border border-white/20">
                                        {service.price}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                            {service.category}
                                        </span>
                                        <div className="flex items-center text-amber-500">
                                            <FiStar className="fill-current" />
                                            <span className="ml-1 text-sm font-bold text-slate-900">{service.rating}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">{service.name}</h3>
                                    <div className="flex items-center text-slate-500 text-sm mb-6">
                                        <FiMapPin className="mr-1" />
                                        <span>{service.location}</span>
                                    </div>
                                    <Link 
                                        to={`/book-service?id=${service.id}&name=${encodeURIComponent(service.name)}`}
                                        className="w-full block py-3 text-center bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center space-x-2 group/btn"
                                    >
                                        <span>Book Now</span>
                                        <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {!loading && filteredServices.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-bold text-slate-900">No services found</h3>
                        <p className="text-slate-500">Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default BrowseServices
