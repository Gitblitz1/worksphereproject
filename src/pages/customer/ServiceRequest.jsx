import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../services/firebase'
import { collection, addDoc } from 'firebase/firestore'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiSend, FiMapPin, FiClock, FiCalendar, FiTool, FiUser, FiMail, FiPhone, FiFileText } from 'react-icons/fi'
import toast from 'react-hot-toast'

const SERVICE_TYPES = [
    { label: 'Electrician', icon: '⚡' },
    { label: 'Plumber', icon: '🔧' },
    { label: 'Carpenter', icon: '🪚' },
    { label: 'Painter', icon: '🖌️' },
    { label: 'HVAC Technician', icon: '❄️' },
    { label: 'House Cleaner', icon: '🧹' },
    { label: 'Gardener', icon: '🌱' },
    { label: 'Mason', icon: '🧱' },
    { label: 'Welder', icon: '🔥' },
    { label: 'Pest Control', icon: '🐛' },
    { label: 'AC Repair', icon: '🌬️' },
    { label: 'Appliance Repair', icon: '🔌' },
    { label: 'Locksmith', icon: '🔑' },
    { label: 'Security Systems', icon: '📷' },
    { label: 'Other', icon: '🛠️' },
]

const TIME_SLOTS = [
    '08:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 02:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM',
]

function ServiceRequest() {
    const { user, userData } = useAuth()
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [submitting, setSubmitting] = useState(false)
    const [form, setForm] = useState({
        serviceType: '',
        userName: userData?.name || user?.displayName || '',
        userEmail: user?.email || '',
        userPhone: userData?.phone || '',
        address: userData?.address || '',
        city: userData?.city || '',
        preferredDate: '',
        preferredTime: '',
        description: '',
        urgency: 'normal',
    })

    const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

    const getTodayStr = () => {
        const d = new Date()
        return d.toISOString().split('T')[0]
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.serviceType) { toast.error('Please select a service type'); return }
        if (!form.address || !form.city) { toast.error('Please provide your address'); return }
        if (!form.preferredDate || !form.preferredTime) { toast.error('Please select date and time'); return }

        setSubmitting(true)
        try {
            await addDoc(collection(db, 'serviceRequests'), {
                ...form,
                userId: user.uid,
                status: 'pending',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            })
            toast.success('Service request submitted! Admin will assign a worker soon.')
            navigate('/dashboard')
        } catch (err) {
            toast.error('Failed to submit request. Try again.')
            console.error(err)
        }
        setSubmitting(false)
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
            <div className="container-custom max-w-2xl">
                <Link to="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-6 text-sm">
                    <FiArrowLeft /> Back to Dashboard
                </Link>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                        <h1 className="text-2xl font-bold">Book a Service</h1>
                        <p className="text-blue-100 text-sm mt-1">Fill in the details and we'll assign a verified professional</p>
                        {/* Progress */}
                        <div className="flex gap-2 mt-4">
                            {[1, 2, 3].map(s => (
                                <div key={s} className={`flex-1 h-1.5 rounded-full transition-all ${step >= s ? 'bg-white' : 'bg-white/30'}`} />
                            ))}
                        </div>
                        <div className="flex justify-between text-xs text-blue-200 mt-1">
                            <span>Service Type</span><span>Your Details</span><span>Schedule</span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        {/* Step 1: Service Selection */}
                        {step >= 1 && (
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">1</span>
                                    Select Service Type
                                </h3>
                                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                                    {SERVICE_TYPES.map(({ label, icon }) => (
                                        <button key={label} type="button" onClick={() => { setForm(p => ({ ...p, serviceType: label })); if (step === 1) setStep(2) }}
                                            className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition text-center ${form.serviceType === label ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-600 hover:border-blue-300'}`}>
                                            <span className="text-2xl">{icon}</span>
                                            <span className="text-xs font-medium leading-tight">{label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Personal Info */}
                        {step >= 2 && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">2</span>
                                    Your Details
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Full Name *</label>
                                        <div className="relative">
                                            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input type="text" name="userName" required value={form.userName} onChange={handleChange}
                                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Email *</label>
                                        <div className="relative">
                                            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input type="email" name="userEmail" required value={form.userEmail} onChange={handleChange}
                                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Phone Number *</label>
                                        <div className="relative">
                                            <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input type="tel" name="userPhone" required value={form.userPhone} onChange={handleChange}
                                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none"
                                                placeholder="+91 98765 43210" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">City *</label>
                                        <div className="relative">
                                            <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input type="text" name="city" required value={form.city} onChange={handleChange}
                                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none"
                                                placeholder="Mumbai" />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Full Address *</label>
                                        <textarea name="address" required rows={2} value={form.address} onChange={handleChange}
                                            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none resize-none"
                                            placeholder="House No, Street, Area, Landmark, Pincode" />
                                    </div>
                                </div>
                                <button type="button" onClick={() => setStep(3)}
                                    className="mt-3 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700">
                                    Continue →
                                </button>
                            </motion.div>
                        )}

                        {/* Step 3: Schedule */}
                        {step >= 3 && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">3</span>
                                    Schedule & Details
                                </h3>
                                <div className="space-y-4">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 mb-1">Preferred Date *</label>
                                            <div className="relative">
                                                <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                                <input type="date" name="preferredDate" required min={getTodayStr()} value={form.preferredDate} onChange={handleChange}
                                                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none" />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 mb-1">Preferred Time *</label>
                                            <div className="relative">
                                                <FiClock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                                <select name="preferredTime" required value={form.preferredTime} onChange={handleChange}
                                                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none">
                                                    <option value="">Select time slot</option>
                                                    {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Urgency</label>
                                        <div className="flex gap-3">
                                            {[{ v: 'normal', l: '🟢 Normal', d: '1-2 days' }, { v: 'urgent', l: '🟡 Urgent', d: 'Same day' }, { v: 'emergency', l: '🔴 Emergency', d: 'ASAP' }].map(({ v, l, d }) => (
                                                <button key={v} type="button" onClick={() => setForm(p => ({ ...p, urgency: v }))}
                                                    className={`flex-1 py-2.5 rounded-lg border-2 text-sm transition ${form.urgency === v ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-600'}`}>
                                                    <div className="font-medium">{l}</div>
                                                    <div className="text-xs text-gray-500">{d}</div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">Problem Description</label>
                                        <div className="relative">
                                            <FiFileText className="absolute left-3 top-3 text-gray-400" />
                                            <textarea name="description" rows={3} value={form.description} onChange={handleChange}
                                                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none resize-none"
                                                placeholder="Describe the issue in detail... (e.g. 'Main switch sparking, no power in kitchen circuit')" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Summary before submit */}
                        {step >= 3 && form.serviceType && form.preferredDate && form.preferredTime && (
                            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-sm">
                                <h4 className="font-semibold text-blue-800 dark:text-blue-400 mb-2">📋 Request Summary</h4>
                                <div className="grid grid-cols-2 gap-1 text-gray-600 dark:text-gray-400">
                                    <span>Service:</span><span className="font-medium text-gray-900 dark:text-white">{form.serviceType}</span>
                                    <span>Date:</span><span className="font-medium text-gray-900 dark:text-white">{form.preferredDate}</span>
                                    <span>Time:</span><span className="font-medium text-gray-900 dark:text-white">{form.preferredTime}</span>
                                    <span>Location:</span><span className="font-medium text-gray-900 dark:text-white">{form.city}</span>
                                    <span>Urgency:</span><span className="font-medium capitalize text-gray-900 dark:text-white">{form.urgency}</span>
                                </div>
                            </div>
                        )}

                        {step >= 3 && (
                            <button type="submit" disabled={submitting}
                                className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2 text-base">
                                {submitting ? (
                                    <><span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" /> Submitting...</>
                                ) : (
                                    <><FiSend /> Submit Service Request</>
                                )}
                            </button>
                        )}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ServiceRequest
