import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiUser, FiMail, FiMapPin, FiCalendar, FiClock, FiFileText, FiCheckCircle, FiChevronRight, FiChevronLeft } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../services/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import toast from 'react-hot-toast'

const ServiceBooking = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const { user, userData } = useAuth()
    
    const serviceId = searchParams.get('id')
    const serviceName = searchParams.get('name') || 'Professional Service'

    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: userData?.name || '',
        email: userData?.email || '',
        address: userData?.address || '',
        serviceType: serviceName,
        date: '',
        time: '',
        description: ''
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const nextStep = () => setStep(step + 1)
    const prevStep = () => setStep(step - 1)

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const requestData = {
                ...formData,
                customerId: user.uid,
                serviceId: serviceId || 'general',
                status: 'pending',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            }
            await addDoc(collection(db, 'serviceRequests'), requestData)
            toast.success('Service request submitted successfully!')
            navigate('/dashboard')
        } catch (err) {
            console.error(err)
            toast.error('Failed to submit request')
        }
    }

    const renderStep = () => {
        switch(step) {
            case 1:
                return (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 font-display">Personal Details</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                <div className="relative">
                                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input 
                                        type="text" name="name" required value={formData.name} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="Enter your name"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input 
                                        type="email" name="email" required value={formData.email} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Service Address</label>
                                <div className="relative">
                                    <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input 
                                        type="text" name="address" required value={formData.address} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="Where do you need the service?"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )
            case 2:
                return (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 font-display">Service Schedule</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Preferred Date</label>
                                <div className="relative">
                                    <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input 
                                        type="date" name="date" required value={formData.date} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Preferred Time</label>
                                <div className="relative">
                                    <FiClock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input 
                                        type="time" name="time" required value={formData.time} onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Service Description</label>
                            <div className="relative">
                                <FiFileText className="absolute left-4 top-4 text-slate-400" />
                                <textarea 
                                    name="description" rows="4" value={formData.description} onChange={handleChange}
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                                    placeholder="Briefly describe what needs to be fixed..."
                                ></textarea>
                            </div>
                        </div>
                    </motion.div>
                )
            case 3:
                return (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="text-center py-8"
                    >
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FiCheckCircle size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Ready to Submit?</h2>
                        <p className="text-slate-500 mb-8 px-8">Please review your details. Once submitted, our admin will assign the best professional for your job.</p>
                        
                        <div className="bg-slate-50 rounded-2xl p-6 text-left space-y-3 mx-6 sm:mx-12">
                            <div className="flex justify-between border-b border-slate-200 pb-2">
                                <span className="text-slate-500 text-sm">Service:</span>
                                <span className="font-bold text-slate-900">{formData.serviceType}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-200 pb-2">
                                <span className="text-slate-500 text-sm">Date:</span>
                                <span className="font-bold text-slate-900">{formData.date}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Time:</span>
                                <span className="font-bold text-slate-900">{formData.time}</span>
                            </div>
                        </div>
                    </motion.div>
                )
            default:
                return null
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-12 flex items-center justify-center px-4">
            <div className="max-w-xl w-full">
                <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                    <div className="h-2 bg-slate-100 w-full relative">
                        <motion.div 
                            className="absolute h-full bg-blue-600 left-0"
                            animate={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 sm:p-12">
                        <AnimatePresence mode="wait">
                            {renderStep()}
                        </AnimatePresence>

                        <div className="mt-12 flex items-center justify-between gap-4">
                            {step > 1 ? (
                                <button 
                                    type="button" onClick={prevStep}
                                    className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all flex items-center space-x-2"
                                >
                                    <FiChevronLeft />
                                    <span>Back</span>
                                </button>
                            ) : (
                                <div />
                            )}

                            {step < 3 ? (
                                <button 
                                    type="button" onClick={nextStep}
                                    className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center space-x-2 ml-auto group"
                                >
                                    <span>Continue</span>
                                    <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            ) : (
                                <button 
                                    type="submit"
                                    className="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 ml-auto"
                                >
                                    Confirm Booking
                                </button>
                            )}
                        </div>
                    </form>
                </div>
                <p className="text-center text-slate-400 text-xs mt-8">
                    Your request will be processed securely. WorkSphere protects your privacy.
                </p>
            </div>
        </div>
    )
}

export default ServiceBooking
