import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import {
    FiUser, FiBriefcase, FiHeart, FiClock,
    FiStar, FiSettings, FiLogOut, FiEdit2
} from 'react-icons/fi'
import { servicesData } from '../data/servicesData'
import { jobsData } from '../data/jobsData'
import { gigsData } from '../data/gigsData'
import toast from 'react-hot-toast'

function Dashboard() {
    const { user, userData, logout } = useAuth()
    const [activeTab, setActiveTab] = useState('overview')
    const [savedItems, setSavedItems] = useState({
        services: [],
        jobs: [],
        gigs: []
    })

    useEffect(() => {
        // Load saved items from localStorage (in a real app, this would come from Firebase)
        const saved = localStorage.getItem('savedItems')
        if (saved) {
            setSavedItems(JSON.parse(saved))
        } else {
            // Mock saved items
            setSavedItems({
                services: servicesData.slice(0, 2),
                jobs: jobsData.slice(0, 2),
                gigs: gigsData.slice(0, 2)
            })
        }
    }, [])

    const stats = [
        { icon: FiBriefcase, label: 'Jobs Applied', value: '12' },
        { icon: FiHeart, label: 'Saved Items', value: savedItems.services.length + savedItems.jobs.length + savedItems.gigs.length },
        { icon: FiClock, label: 'Pending', value: '3' },
        { icon: FiStar, label: 'Reviews', value: '8' },
    ]

    const tabs = [
        { id: 'overview', label: 'Overview', icon: FiUser },
        { id: 'saved', label: 'Saved Items', icon: FiHeart },
        { id: 'applications', label: 'Applications', icon: FiBriefcase },
        { id: 'settings', label: 'Settings', icon: FiSettings },
    ]

    const handleRemoveSaved = (type, id) => {
        const updated = { ...savedItems }
        updated[type] = updated[type].filter(item => item.id !== id)
        setSavedItems(updated)
        localStorage.setItem('savedItems', JSON.stringify(updated))
        toast.success('Removed from saved')
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
            <div className="container-custom">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24">
                            {/* Profile Info */}
                            <div className="text-center mb-6">
                                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-3xl text-white font-bold">
                                        {user?.displayName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                                    </span>
                                </div>
                                <h2 className="text-xl font-semibold">{user?.displayName || 'User'}</h2>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">{user?.email}</p>
                                <button className="mt-2 text-primary-600 hover:text-primary-700 text-sm flex items-center gap-1 mx-auto">
                                    <FiEdit2 /> Edit Profile
                                </button>
                            </div>

                            {/* Navigation */}
                            <nav className="space-y-2">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === tab.id
                                                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600'
                                                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                            }`}
                                    >
                                        <tab.icon className="w-5 h-5" />
                                        <span>{tab.label}</span>
                                    </button>
                                ))}
                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 transition"
                                >
                                    <FiLogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Stats Grid */}
                        {activeTab === 'overview' && (
                            <>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                    {stats.map((stat, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
                                        >
                                            <stat.icon className="w-8 h-8 text-primary-600 mb-3" />
                                            <div className="text-2xl font-bold">{stat.value}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                                    <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                                    <div className="space-y-4">
                                        <ActivityItem
                                            icon={FiBriefcase}
                                            title="Applied for Senior Developer position"
                                            time="2 hours ago"
                                        />
                                        <ActivityItem
                                            icon={FiHeart}
                                            title="Saved Electrical Service"
                                            time="5 hours ago"
                                        />
                                        <ActivityItem
                                            icon={FiStar}
                                            title="Received 5-star rating"
                                            time="1 day ago"
                                        />
                                        <ActivityItem
                                            icon={FiClock}
                                            title="Job interview scheduled"
                                            time="2 days ago"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Saved Items Tab */}
                        {activeTab === 'saved' && (
                            <div className="space-y-8">
                                {/* Saved Services */}
                                {savedItems.services.length > 0 && (
                                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                                        <h3 className="text-xl font-semibold mb-4">Saved Services</h3>
                                        <div className="space-y-4">
                                            {savedItems.services.map((item) => (
                                                <SavedItemCard
                                                    key={item.id}
                                                    item={item}
                                                    type="service"
                                                    onRemove={() => handleRemoveSaved('services', item.id)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Saved Jobs */}
                                {savedItems.jobs.length > 0 && (
                                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                                        <h3 className="text-xl font-semibold mb-4">Saved Jobs</h3>
                                        <div className="space-y-4">
                                            {savedItems.jobs.map((item) => (
                                                <SavedItemCard
                                                    key={item.id}
                                                    item={item}
                                                    type="job"
                                                    onRemove={() => handleRemoveSaved('jobs', item.id)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Saved Gigs */}
                                {savedItems.gigs.length > 0 && (
                                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                                        <h3 className="text-xl font-semibold mb-4">Saved Gigs</h3>
                                        <div className="space-y-4">
                                            {savedItems.gigs.map((item) => (
                                                <SavedItemCard
                                                    key={item.id}
                                                    item={item}
                                                    type="gig"
                                                    onRemove={() => handleRemoveSaved('gigs', item.id)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {savedItems.services.length === 0 &&
                                    savedItems.jobs.length === 0 &&
                                    savedItems.gigs.length === 0 && (
                                        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
                                            <p className="text-gray-500 dark:text-gray-400">No saved items yet</p>
                                        </div>
                                    )}
                            </div>
                        )}

                        {/* Applications Tab */}
                        {activeTab === 'applications' && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                                <h3 className="text-xl font-semibold mb-4">Your Applications</h3>
                                <div className="space-y-4">
                                    <ApplicationCard
                                        title="Senior Frontend Developer"
                                        company="Tech Corp India"
                                        status="pending"
                                        date="Applied 2 days ago"
                                    />
                                    <ApplicationCard
                                        title="Web Developer"
                                        company="Digital Solutions"
                                        status="interview"
                                        date="Applied 5 days ago"
                                    />
                                    <ApplicationCard
                                        title="UI/UX Designer"
                                        company="Creative Studio"
                                        status="rejected"
                                        date="Applied 1 week ago"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === 'settings' && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                                <h3 className="text-xl font-semibold mb-6">Account Settings</h3>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            defaultValue={user?.displayName || ''}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            defaultValue={user?.email || ''}
                                            disabled
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-600 cursor-not-allowed"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            defaultValue="+91 98765 43210"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Location</label>
                                        <input
                                            type="text"
                                            defaultValue="Mumbai, India"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                                        />
                                    </div>

                                    <div className="flex gap-4">
                                        <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700">
                                            Save Changes
                                        </button>
                                        <button className="border border-gray-300 dark:border-gray-600 px-6 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

// Helper Components
function ActivityItem({ icon: Icon, title, time }) {
    return (
        <div className="flex items-center gap-3 py-2 border-b dark:border-gray-700 last:border-0">
            <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-full">
                <Icon className="w-4 h-4 text-primary-600" />
            </div>
            <div className="flex-1">
                <p className="font-medium">{title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{time}</p>
            </div>
        </div>
    )
}

function SavedItemCard({ item, type, onRemove }) {
    return (
        <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
                <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-gray-500">
                        {type === 'service' && `₹${item.price}/hr`}
                        {type === 'job' && `₹${item.salary?.toLocaleString()}/year`}
                        {type === 'gig' && `₹${item.budget?.toLocaleString()}`}
                    </p>
                </div>
            </div>
            <button
                onClick={onRemove}
                className="text-red-500 hover:text-red-600"
            >
                Remove
            </button>
        </div>
    )
}

function ApplicationCard({ title, company, status, date }) {
    const statusColors = {
        pending: 'bg-yellow-100 text-yellow-800',
        interview: 'bg-green-100 text-green-800',
        rejected: 'bg-red-100 text-red-800',
    }

    return (
        <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-gray-500">{company}</p>
                <p className="text-xs text-gray-400 mt-1">{date}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        </div>
    )
}

export default Dashboard