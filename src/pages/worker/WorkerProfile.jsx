import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../services/firebase'
import { doc, updateDoc } from 'firebase/firestore'
import { 
    FiUser, FiPhone, FiBriefcase, FiAward, FiInfo, FiMapPin, 
    FiCalendar, FiClock, FiCheck, FiEdit3, FiSave, FiX, FiShield,
    FiStar, FiZap, FiTarget, FiBox
} from 'react-icons/fi'
import toast from 'react-hot-toast'

const SERVICE_TYPES = [
    'Electrician', 'Plumber', 'Carpenter', 'Painter', 'HVAC Technician',
    'House Cleaner', 'Gardener', 'Mason', 'Welder', 'Pest Control',
    'AC Repair', 'Appliance Repair', 'Locksmith', 'Security Systems'
]

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function WorkerProfile({ isComponent = false }) {
    const { user, userData, updateUserData } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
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
        if (!isEditing) return
        setFormData(prev => ({
            ...prev,
            availability: { ...prev.availability, [day]: !prev.availability[day] }
        }))
    }

    const handleSave = async () => {
        setLoading(true)
        try {
            const finalData = {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
                updatedAt: new Date().toISOString()
            }
            await updateUserData(finalData)
            toast.success('Identity Specs Updated')
            setIsEditing(false)
        } catch (err) {
            toast.error('Update Failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={isComponent ? "bg-white" : "min-h-screen bg-slate-950 font-display pt-28 pb-12"}>
            <div className={isComponent ? "max-w-full" : "container-custom"}>
                {/* Header Section */}
                {!isComponent && (
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
                        <div>
                            <motion.span 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-blue-500 font-black tracking-[0.5em] uppercase text-[10px]"
                            >
                                PROFILE COMMAND
                            </motion.span>
                            <h1 className="text-5xl lg:text-7xl font-black text-white mt-4 uppercase tracking-tight leading-none">
                                Identity <span className="text-slate-500">Specs.</span>
                            </h1>
                        </div>
                        <div className="flex gap-4">
                            {!isEditing ? (
                                <button onClick={() => setIsEditing(true)} 
                                    className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all flex items-center gap-3">
                                    <FiEdit3 /> Modify Parameters
                                </button>
                            ) : (
                                <div className="flex gap-4">
                                    <button onClick={() => setIsEditing(false)} 
                                        className="px-8 py-4 bg-red-600/10 text-red-500 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600/20 transition-all flex items-center gap-3">
                                        <FiX /> Terminate
                                    </button>
                                    <button onClick={handleSave} disabled={loading}
                                        className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all flex items-center gap-3 shadow-xl shadow-blue-900/40">
                                        {loading ? <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> : <FiSave />}
                                        Commit Changes
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
                
                {isComponent && isEditing && (
                    <div className="flex justify-end p-6 border-b border-slate-100 mb-6 bg-slate-50/50">
                         <div className="flex gap-4">
                            <button onClick={() => setIsEditing(false)} className="px-6 py-2 bg-slate-200 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest">Cancel</button>
                            <button onClick={handleSave} className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest">Save Specs</button>
                         </div>
                    </div>
                )}
                
                {isComponent && !isEditing && (
                    <div className="flex justify-between items-center p-8 border-b border-slate-100 mb-6 font-black uppercase tracking-tight">
                         <span>Pro Specs Management</span>
                         <button onClick={() => setIsEditing(true)} className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><FiEdit3 /> Edit</button>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left: Identity Sidebar */}
                    <div className="lg:col-span-1 space-y-10">
                        <div className="bg-white/5 p-12 rounded-[4rem] border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                            
                            <div className="relative z-10 text-center">
                                <div className="w-40 h-40 bg-slate-900 border-4 border-white/10 rounded-[3rem] mx-auto mb-8 flex items-center justify-center font-black text-white text-6xl shadow-2xl relative overflow-hidden">
                                    {formData.name?.[0]}
                                    <div className="absolute bottom-0 inset-x-0 bg-blue-600/20 h-1/3 blur-xl"></div>
                                </div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">{formData.name}</h3>
                                <p className="text-blue-500 font-bold uppercase text-[10px] tracking-[0.3em] mb-8">{formData.serviceType} Specialist</p>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                                        <div className="text-slate-500 text-[8px] font-black uppercase tracking-widest mb-1">Rating</div>
                                        <div className="text-white font-black flex items-center justify-center gap-2"><FiStar className="text-amber-500" /> {userData?.rating || '5.0'}</div>
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                                        <div className="text-slate-500 text-[8px] font-black uppercase tracking-widest mb-1">Status</div>
                                        <div className="text-white font-black flex items-center justify-center gap-2">
                                            <FiShield className={userData?.isVerified ? "text-green-500" : "text-amber-500"} /> 
                                            {userData?.isVerified ? "Elite" : "Awaiting"}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Intel */}
                        <div className="bg-white/5 p-10 rounded-[3.5rem] border border-white/5 space-y-8">
                            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">Contact Gateway</h4>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-blue-500"><FiPhone /></div>
                                    <div className="text-[10px] font-black uppercase text-white tracking-widest">{formData.phone}</div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-blue-500"><FiMapPin /></div>
                                    <div className="text-[10px] font-black uppercase text-white tracking-widest">{formData.city}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Detailed Parameters */}
                    <div className="lg:col-span-2 space-y-10">
                        <section className="bg-white rounded-[4rem] p-12 lg:p-16 shadow-2xl space-y-12">
                            {/* General Parameters */}
                            <div>
                                <h4 className="text-slate-950 font-black uppercase text-xl tracking-tight mb-10 flex items-center gap-3">
                                    <FiBriefcase className="text-blue-600" /> Professional Core
                                </h4>
                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Spec Category</label>
                                        <select disabled={!isEditing} name="serviceType" value={formData.serviceType} onChange={handleChange}
                                            className="w-full px-8 py-5 bg-slate-50 rounded-[1.5rem] border border-transparent outline-none focus:border-blue-500 font-bold uppercase text-[10px] tracking-widest appearance-none disabled:opacity-60 bg-white">
                                            {SERVICE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Years Of Field Work</label>
                                        <input disabled={!isEditing} type="number" name="experience" value={formData.experience} onChange={handleChange}
                                            className="w-full px-8 py-5 bg-slate-50 rounded-[1.5rem] border border-transparent outline-none focus:border-blue-500 font-bold text-sm uppercase disabled:opacity-60" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Hourly Package (₹)</label>
                                        <input disabled={!isEditing} type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange}
                                            className="w-full px-8 py-5 bg-slate-50 rounded-[1.5rem] border border-transparent outline-none focus:border-blue-500 font-bold text-sm uppercase disabled:opacity-60" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Elite Skills (Comma Separated)</label>
                                        <input disabled={!isEditing} type="text" name="skills" value={formData.skills} onChange={handleChange}
                                            className="w-full px-8 py-5 bg-slate-50 rounded-[1.5rem] border border-transparent outline-none focus:border-blue-500 font-bold text-[10px] tracking-widest uppercase disabled:opacity-60" />
                                    </div>
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Operational Vision / Bio</label>
                                <textarea disabled={!isEditing} name="bio" rows="4" value={formData.bio} onChange={handleChange}
                                    className="w-full p-8 bg-slate-50 rounded-[2.5rem] border border-transparent outline-none focus:border-blue-500 font-bold text-sm leading-relaxed uppercase disabled:opacity-60 resize-none italic"
                                ></textarea>
                            </div>

                            {/* Availability Terminal */}
                            <div className="pt-10 border-t border-slate-100">
                                <h4 className="text-slate-950 font-black uppercase text-xl tracking-tight mb-10 flex items-center gap-3">
                                    <FiCalendar className="text-blue-600" /> Availability Sync
                                </h4>
                                <div className="space-y-8">
                                    <div className="flex flex-wrap gap-4">
                                        {DAYS.map(day => (
                                            <button key={day} onClick={() => toggleDay(day)}
                                                className={`px-6 py-4 rounded-2xl border-2 transition-all font-black uppercase text-[10px] tracking-widest ${
                                                    formData.availability[day] 
                                                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                                                    : 'border-slate-50 text-slate-300'
                                                } ${isEditing ? 'cursor-pointer hover:shadow-lg' : 'cursor-default'}`}>
                                                {day}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 gap-8 bg-slate-50 p-10 rounded-[2.5rem]">
                                        <div className="space-y-3">
                                            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Shift Initiation</label>
                                            <div className="flex items-center gap-3 text-slate-900 font-black uppercase text-lg"><FiClock className="text-blue-500" /> {formData.workingHours.start}</div>
                                            {isEditing && <input type="time" value={formData.workingHours.start} onChange={(e) => setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, start: e.target.value }}))} className="w-full mt-2 p-2 rounded-lg border border-slate-200 outline-none" />}
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Shift Termination</label>
                                            <div className="flex items-center gap-3 text-slate-900 font-black uppercase text-lg"><FiClock className="text-blue-500" /> {formData.workingHours.end}</div>
                                            {isEditing && <input type="time" value={formData.workingHours.end} onChange={(e) => setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, end: e.target.value }}))} className="w-full mt-2 p-2 rounded-lg border border-slate-200 outline-none" />}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WorkerProfile
