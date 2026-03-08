import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    FiUser, FiPhone, FiBriefcase, FiAward, FiInfo, FiMapPin, 
    FiCalendar, FiClock, FiChevronRight, FiChevronLeft, FiCheck 
} from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const SERVICE_TYPES = [
    'Electrician', 'Plumber', 'Carpenter', 'Painter', 'HVAC Technician',
    'House Cleaner', 'Gardener', 'Mason', 'Welder', 'Pest Control',
    'AC Repair', 'Appliance Repair', 'Locksmith', 'Security Systems'
]

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const WorkerProfileBuilder = ({ onComplete }) => {
    const { userData, updateUserData } = useAuth()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: userData?.name || '',
        phone: userData?.phone || '',
        serviceType: userData?.serviceType || '',
        experience: userData?.experience || '',
        bio: userData?.bio || '',
        city: userData?.city || '',
        address: userData?.address || '',
        hourlyRate: userData?.hourlyRate || '',
        skills: Array.isArray(userData?.skills) ? userData.skills.join(', ') : '',
        availability: userData?.availability || {
            Monday: true, Tuesday: true, Wednesday: true, Thursday: true, Friday: true, Saturday: false, Sunday: false
        },
        workingHours: userData?.workingHours || { start: '09:00', end: '18:00' }
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const toggleDay = (day) => {
        setFormData(prev => ({
            ...prev,
            availability: { ...prev.availability, [day]: !prev.availability[day] }
        }))
    }

    const nextStep = () => setStep(step + 1)
    const prevStep = () => setStep(step - 1)

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const finalData = {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
                profileComplete: true,
                isAvailable: true,
                isVerified: false, // Wait for admin
                updatedAt: new Date().toISOString()
            }
            await updateUserData(finalData)
            toast.success('Profile completed successfully!')
            if (onComplete) onComplete()
        } catch (err) {
            toast.error('Failed to save profile')
        } finally {
            setLoading(false)
        }
    }

    const renderStep = () => {
        switch(step) {
            case 1:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Basic Information</h2>
                            <p className="text-slate-500 mb-8 text-sm">Let's start with your contact details</p>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Full Name</label>
                                <div className="relative">
                                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input type="text" name="name" value={formData.name} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Phone Number</label>
                                <div className="relative">
                                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">City</label>
                                <div className="relative">
                                    <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input type="text" name="city" value={formData.city} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )
            case 2:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Professional Details</h2>
                            <p className="text-slate-500 mb-8 text-sm">Tell us about your skills and experience</p>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Service Type</label>
                                <div className="relative">
                                    <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <select name="serviceType" value={formData.serviceType} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white">
                                        <option value="">Select Category</option>
                                        {SERVICE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Experience (Years)</label>
                                    <div className="relative">
                                        <FiAward className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input type="number" name="experience" value={formData.experience} onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Hourly Rate (₹)</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                        <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Bio / Description</label>
                                <textarea name="bio" rows="3" value={formData.bio} onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                                    placeholder="Tell customers why they should hire you..."
                                ></textarea>
                            </div>
                        </div>
                    </motion.div>
                )
            case 3:
                return (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Availability</h2>
                            <p className="text-slate-500 mb-8 text-sm">When are you available for jobs?</p>
                        </div>
                        <div className="space-y-6">
                            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                                {DAYS.map(day => (
                                    <button key={day} onClick={() => toggleDay(day)}
                                        className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all ${
                                            formData.availability[day] 
                                            ? 'border-blue-600 bg-blue-50 text-blue-600' 
                                            : 'border-slate-100 text-slate-400'
                                        }`}
                                    >
                                        <span className="text-[10px] font-bold uppercase">{day.slice(0, 3)}</span>
                                        {formData.availability[day] ? <FiCheck className="mt-1" /> : <span className="mt-1 text-xs">x</span>}
                                    </button>
                                ))}
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Start Time</label>
                                    <input type="time" value={formData.workingHours.start} 
                                        onChange={(e) => setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, start: e.target.value }}))}
                                        className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">End Time</label>
                                    <input type="time" value={formData.workingHours.end} 
                                        onChange={(e) => setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, end: e.target.value }}))}
                                        className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )
            default:
                return null
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
            <div className="max-w-2xl w-full">
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-100 overflow-hidden">
                    <div className="flex">
                        <div className="w-1/3 bg-slate-900 p-8 hidden md:flex flex-col justify-between text-white">
                            <div>
                                <div className="w-10 h-10 bg-blue-600 rounded-xl mb-8 flex items-center justify-center font-bold text-xl">W</div>
                                <h1 className="text-2xl font-bold mb-4">Complete Your Profile</h1>
                                <p className="text-slate-400 text-sm leading-relaxed">Fill in your details to get verified and start receiving job requests from WorkSphere admin.</p>
                            </div>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center space-x-3">
                                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm ${step >= i ? 'bg-blue-600 border-blue-600' : 'border-slate-700 text-slate-500'}`}>
                                            {step > i ? <FiCheck /> : i}
                                        </div>
                                        <span className={`text-sm ${step >= i ? 'text-white' : 'text-slate-500'}`}>
                                            {i === 1 ? 'Personal' : i === 2 ? 'Professional' : 'Schedule'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex-1 p-8 sm:p-12">
                            <AnimatePresence mode="wait">
                                {renderStep()}
                            </AnimatePresence>

                            <div className="mt-12 flex items-center justify-between">
                                {step > 1 ? (
                                    <button onClick={prevStep}
                                        className="text-slate-500 font-bold hover:text-slate-900 flex items-center space-x-2 transition-colors">
                                        <FiChevronLeft /> <span>Back</span>
                                    </button>
                                ) : (
                                    <div />
                                )}

                                {step < 3 ? (
                                    <button onClick={nextStep}
                                        className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center space-x-2 group">
                                        <span>Next Step</span>
                                        <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                ) : (
                                    <button onClick={handleSubmit} disabled={loading}
                                        className="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all flex items-center space-x-2">
                                        {loading ? 'Saving...' : 'Complete Profile'}
                                        {!loading && <FiCheck />}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WorkerProfileBuilder
