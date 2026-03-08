import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHeart, FiShare2, FiStar, FiMapPin, FiBriefcase } from 'react-icons/fi'
import { useState } from 'react'
import toast from 'react-hot-toast'

import { useTheme } from '../context/ThemeContext'

function Card({ item, type = 'service' }) {
    const { theme } = useTheme()
    const [isSaved, setIsSaved] = useState(false)

    const handleSave = (e) => {
        e.preventDefault()
        setIsSaved(!isSaved)
        toast.success(isSaved ? 'Removed from saved' : 'Added to saved')
    }

    const handleShare = (e) => {
        e.preventDefault()
        navigator.clipboard.writeText(window.location.origin + `/${type}s/${item.id}`)
        toast.success('Link copied to clipboard!')
    }

    const getLinkPath = () => {
        switch (type) {
            case 'job': return `/jobs/${item.id}`
            case 'gig': return `/gigs/${item.id}`
            default: return `/services/${item.id}`
        }
    }

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`rounded-[2.5rem] overflow-hidden transition-all duration-300 border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl shadow-black/20' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}
        >
            <Link to={getLinkPath()}>
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        loading="lazy"
                    />

                    {/* Overlay Icons */}
                    <div className="absolute top-4 right-4 flex gap-2">
                        <button
                            onClick={handleSave}
                            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition"
                        >
                            <FiHeart className={isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
                        </button>
                        <button
                            onClick={handleShare}
                            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition"
                        >
                            <FiShare2 className="text-gray-600" />
                        </button>
                    </div>

                    {/* Category Badge */}
                    <span className="absolute bottom-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm">
                        {item.category}
                    </span>
                </div>

                {/* Content */}
                <div className="p-8">
                    <h3 className={`text-xl font-black mb-3 line-clamp-1 uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                        {item.description}
                    </p>

                    {/* Rating */}
                    {item.rating && (
                        <div className="flex items-center gap-1 mb-3">
                            <FiStar className="text-yellow-400 fill-yellow-400" />
                             <span className={`font-black uppercase text-[12px] ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{item.rating}</span>
                             <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">(120+ reviews)</span>
                        </div>
                    )}

                    {/* Location */}
                    {item.location && (
                        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 mb-3">
                            <FiMapPin />
                            <span className="text-sm">{item.location}</span>
                        </div>
                    )}

                    {/* Price/Salary */}
                    <div className="flex justify-between items-center">
                        <div>
                            {type === 'job' ? (
                                <>
                                    <span className="text-sm text-gray-500">Salary</span>
                                    <p className="text-2xl font-bold text-primary-600">₹{item.salary?.toLocaleString()}</p>
                                </>
                            ) : type === 'gig' ? (
                                <>
                                    <span className="text-sm text-gray-500">Budget</span>
                                    <p className="text-2xl font-bold text-primary-600">₹{item.budget?.toLocaleString()}</p>
                                </>
                            ) : (
                                <>
                                    <span className="text-sm text-gray-500">Starting from</span>
                                    <p className="text-2xl font-bold text-primary-600">₹{item.price}/hr</p>
                                </>
                            )}
                        </div>

                        {type === 'job' && (
                            <div className="flex items-center gap-1 text-gray-500">
                                <FiBriefcase />
                                <span className="text-sm">{item.type}</span>
                            </div>
                        )}
                    </div>

                    {/* Provider/Company */}
                    <div className="mt-4 pt-4 border-t dark:border-gray-700">
                        <p className="text-sm text-gray-500">
                            {type === 'job' ? item.company : item.provider || item.client}
                        </p>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export default Card