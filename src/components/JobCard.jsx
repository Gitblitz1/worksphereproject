import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHeart, FiShare2, FiMapPin, FiBriefcase, FiDollarSign, FiCalendar } from 'react-icons/fi'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { formatIndianRupee, formatIndianDate } from '../utils/helpers'

function JobCard({ job }) {
    const [isSaved, setIsSaved] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const handleSave = (e) => {
        e.preventDefault()
        setIsSaved(!isSaved)
        toast.success(isSaved ? 'Removed from saved' : 'Added to saved')
    }

    const handleShare = (e) => {
        e.preventDefault()
        navigator.clipboard.writeText(window.location.origin + `/jobs/${job.id}`)
        toast.success('Link copied to clipboard!')
    }

    const getTypeColor = (type) => {
        switch (type) {
            case 'Full-time': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            case 'Part-time': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
            case 'Contract': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
            case 'Remote': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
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
            <Link to={`/jobs/${job.id}`}>
                <div className="flex flex-col md:flex-row">
                    {/* Image Section */}
                    <div className="md:w-48 h-48 md:h-auto relative overflow-hidden">
                        <img
                            src={job.image}
                            alt={job.title}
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
                            {job.category}
                        </span>
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 p-6">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-semibold group-hover:text-primary-600 transition">
                                {job.title}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(job.type)}`}>
                                {job.type}
                            </span>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                            {job.description}
                        </p>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                <FiBriefcase className="text-primary-600" />
                                <div>
                                    <p className="text-xs">Company</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{job.company}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                <FiMapPin className="text-primary-600" />
                                <div>
                                    <p className="text-xs">Location</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{job.location}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                <FiDollarSign className="text-primary-600" />
                                <div>
                                    <p className="text-xs">Salary</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{formatIndianRupee(job.salary)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                <FiCalendar className="text-primary-600" />
                                <div>
                                    <p className="text-xs">Posted</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{formatIndianDate(job.postedDate)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Apply Button */}
                        <div className="flex justify-end">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition"
                            >
                                Apply Now
                            </motion.button>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}

export default JobCard