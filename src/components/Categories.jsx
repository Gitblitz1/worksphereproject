import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
    FiZap, FiWifi, FiTool, FiBox, FiPenTool, FiCamera,
    FiBriefcase, FiHome, FiHardDrive, FiAirplay, FiShoppingBag, FiSun
} from 'react-icons/fi'

const categories = [
    { name: 'Electrician', icon: FiZap, count: '150+', color: 'from-yellow-400 to-yellow-600' },
    { name: 'Plumber', icon: FiWifi, count: '120+', color: 'from-blue-400 to-blue-600' },
    { name: 'Carpenter', icon: FiTool, count: '80+', color: 'from-green-400 to-green-600' },
    { name: 'Mason', icon: FiBox, count: '200+', color: 'from-orange-400 to-orange-600' },
    { name: 'Painter', icon: FiPenTool, count: '90+', color: 'from-purple-400 to-purple-600' },
    { name: 'AC Repair', icon: FiAirplay, count: '70+', color: 'from-cyan-400 to-cyan-600' },
    { name: 'CCTV', icon: FiCamera, count: '40+', color: 'from-gray-400 to-gray-600' },
    { name: 'Shifting', icon: FiHome, count: '100+', color: 'from-red-400 to-red-600' },
    { name: 'Cleaning', icon: FiHardDrive, count: '85+', color: 'from-indigo-400 to-indigo-600' },
    { name: 'Gardening', icon: FiSun, count: '60+', color: 'from-green-400 to-green-600' },
    { name: 'Web Dev', icon: FiBriefcase, count: '50+', color: 'from-pink-400 to-pink-600' },
    { name: 'Design', icon: FiShoppingBag, count: '45+', color: 'from-teal-400 to-teal-600' },
]

function Categories() {
    return (
        <section className="py-16 bg-white dark:bg-gray-800">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Find the right professionals for your needs across 50+ service categories
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                to={`/services?category=${category.name.toLowerCase()}`}
                                className="block group"
                            >
                                <div className={`bg-gradient-to-br ${category.color} p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition transform hover:-translate-y-1`}>
                                    <category.icon className="w-8 h-8 mb-3" />
                                    <h3 className="font-semibold mb-1">{category.name}</h3>
                                    <p className="text-sm opacity-90">{category.count}+ professionals</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Categories