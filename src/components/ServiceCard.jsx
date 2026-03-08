import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHeart, FiShare2, FiStar, FiMapPin, FiUser } from 'react-icons/fi'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { formatIndianRupee } from '../utils/helpers'

function ServiceCard({ service }) {
    const [isSaved, setIsSaved] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const handleSave = (e) => {
        e.preventDefault()
        setIsSaved(!isSaved)
        toast.success(isSaved ? 'Removed from saved' : 'Added to saved')
    }

    const handleShare = (e) => {
        e.preventDefault()
        navigator.clipboard.writeText(window.location.origin + `/services/${service.id}`)
        toast.success('Link copied to clipboard!')
    }

    return (
        <motion.div
            whileHover={{ y: -5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
        >
            <Link to={`/services/${service.id}`}>
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={service.image}
                        alt={service.title}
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
                        {service.category}
                    </span>
                </div>

                {/* Content Section */}
                <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 line-clamp-1 group-hover:text-primary-600 transition">
                        {service.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                        {service.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                        <FiStar className="text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold">{service.rating}</span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">(120+ reviews)</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 mb-3">
                        <FiMapPin />
                        <span className="text-sm">{service.location}</span>
                    </div>

                    {/* Provider and Price */}
                    <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                                <FiUser className="text-white text-sm" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">{service.provider}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{service.experience}</p>
                            </div>
                        </div>

                        <div className="text-right">
                            <p className="text-xs text-gray-500 dark:text-gray-400">Starting from</p>
                            <p className="text-xl font-bold text-primary-600">{formatIndianRupee(service.price)}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">per hour</p>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export default ServiceCard