import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function CategoryCard({ category, index }) {
    const icons = {
        'Electrician': '⚡',
        'Plumber': '🔧',
        'Carpenter': '🔨',
        'Mason': '🧱',
        'Painter': '🎨',
        'AC Repair': '❄️',
        'CCTV': '📹',
        'Shifting': '🚚',
        'Cleaning': '🧹',
        'Gardening': '🌱',
        'Pest Control': '🐜',
        'Smart Home': '🏠',
        'Roofing': '🏗️',
        'Flooring': '🪵',
        'Glass Work': '🪟',
        'Furniture': '🪑',
        'Appliance': '🔌',
        'Car Wash': '🚗',
        'Pool Care': '🏊',
        'Solar': '☀️'
    }

    const getColor = (index) => {
        const colors = [
            'from-blue-500 to-blue-600',
            'from-green-500 to-green-600',
            'from-yellow-500 to-yellow-600',
            'from-red-500 to-red-600',
            'from-purple-500 to-purple-600',
            'from-pink-500 to-pink-600',
            'from-indigo-500 to-indigo-600',
            'from-teal-500 to-teal-600',
            'from-orange-500 to-orange-600',
            'from-cyan-500 to-cyan-600',
        ]
        return colors[index % colors.length]
    }

    const getCount = (category) => {
        const counts = {
            'Electrician': '150+',
            'Plumber': '120+',
            'Carpenter': '80+',
            'Mason': '200+',
            'Painter': '90+',
            'AC Repair': '70+',
            'CCTV': '40+',
            'Shifting': '100+',
            'Cleaning': '85+',
            'Gardening': '60+',
            'Pest Control': '45+',
            'Smart Home': '30+',
            'Roofing': '55+',
            'Flooring': '40+',
            'Glass Work': '35+',
            'Furniture': '50+',
            'Appliance': '65+',
            'Car Wash': '75+',
            'Pool Care': '25+',
            'Solar': '20+'
        }
        return counts[category] || '50+'
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="relative group"
        >
            <Link to={`/services?category=${category.toLowerCase()}`}>
                <div className={`bg-gradient-to-br ${getColor(index)} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300`}>
                    {/* Icon */}
                    <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                        {icons[category] || '🛠️'}
                    </div>

                    {/* Category Name */}
                    <h3 className="text-lg font-semibold mb-1">{category}</h3>

                    {/* Count */}
                    <p className="text-sm opacity-90">{getCount(category)} professionals</p>

                    {/* Hover Effect - Arrow */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-white dark:bg-gray-800 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
            </Link>
        </motion.div>
    )
}

export default CategoryCard