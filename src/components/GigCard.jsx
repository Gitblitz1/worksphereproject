import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHeart, FiShare2, FiClock, FiBriefcase, FiDollarSign, FiUser } from 'react-icons/fi'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { formatIndianRupee } from '../utils/helpers'

function GigCard({ gig }) {
    const [isSaved, setIsSaved] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const handleSave = (e) => {
        e.preventDefault()
        setIsSaved(!isSaved)
        toast.success(isSaved ? 'Removed from saved' : 'Added to saved')
    }

    const handleShare = (e) => {
        e.preventDefault()
        navigator.clipboard.writeText(window.location.origin + `/gigs/${gig.id}`)
        toast.success('Link copied to clipboard!')
    }

    const getLevelColor = (level) => {
        switch (level) {
            case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
            case 'Expert': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
        }
    }

    return (
        <motion.div
            whileHover={{ y: -5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
        >
            <Link to={`/gigs/${gig.id}`}>
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={gig.image}
                        alt={gig.title}
                        className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'
                            }`}
                        loading="lazy"
                    />

                    {/* Overlay Icons */}
                    <div className="absolute top-4 right-4 flex gap-2">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleSave}
                            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition shadow-lg"
                        >
                            <FiHeart className={isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleShare}
                            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition shadow-lg"
                        >
                            <FiShare2 className="text-gray-600" />
                        </motion.button>
                    </div>

                    {/* Category Badge */}
                    <span className="absolute bottom-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                        {gig.category}
                    </span>

                    {/* Level Badge */}
                    <span className={`absolute bottom-4 right-4 px-3 py-1 rounded-full text-sm font-medium shadow-lg ${getLevelColor(gig.level)}`}>
                        {gig.level}
                    </span>
                </div>

                {/* Content Section */}
                <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 line-clamp-1 group-hover:text-primary-600 transition">
                        {gig.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                        {gig.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {gig.skills?.slice(0, 3).map((skill, index) => (
                            <span
                                key={index}
                                className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs"
                            >
                                {skill}
                            </span>
                        ))}
                        {gig.skills?.length > 3 && (
                            <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                                +{gig.skills.length - 3} more
                            </span>
                        )}
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                            <FiDollarSign className="text-primary-600" />
                            <div>
                                <p className="text-xs">Budget</p>
                                <p className="font-semibold text-gray-900 dark:text-white">
                                    {formatIndianRupee(gig.budget)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                            <FiClock className="text-primary-600" />
                            <div>
                                <p className="text-xs">Duration</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{gig.duration}</p>
                            </div>
                        </div>
                    </div>

                    {/* Client Info */}
                    <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                                <FiUser className="text-white text-sm" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">{gig.client}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Client</p>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition"
                        >
                            Apply Now
                        </motion.button>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export default GigCard