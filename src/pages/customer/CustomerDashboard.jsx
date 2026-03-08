import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../services/firebase'
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FiLogOut, FiHome, FiPlusCircle, FiClock, FiCheckCircle,
    FiUser, FiSettings, FiStar, FiMapPin, FiPhone, FiCalendar,
    FiTool, FiBriefcase, FiSave, FiEdit3, FiAlertCircle,
    FiGrid, FiActivity, FiChevronRight, FiSearch, FiLayers
} from 'react-icons/fi'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
    pending: 'text-amber-600 bg-amber-50',
    assigned: 'text-blue-600 bg-blue-50',
    in_progress: 'text-purple-600 bg-purple-50',
    completed: 'text-green-600 bg-green-50',
    cancelled: 'text-red-600 bg-red-50',
}

function CustomerDashboard() {
    const { user, userData, logout, updateUserData } = useAuth()
    const [activeTab, setActiveTab] = useState('overview')
    const [myRequests, setMyRequests] = useState([])
    const [editing, setEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [profile, setProfile] = useState({
        name: userData?.name || '',
        phone: userData?.phone || '',
        city: userData?.city || '',
        address: userData?.address || '',
    })

    useEffect(() => {
        if (!user) return
        const q = query(
            collection(db, 'serviceRequests'),
            where('customerId', '==', user.uid),
            orderBy('createdAt', 'desc')
        )
        const unsub = onSnapshot(q, snap => setMyRequests(snap.docs.map(d => ({ id: d.id, ...d.data() }))))
        return () => unsub()
    }, [user])

    const handleSaveProfile = async (e) => {
        if (e) e.preventDefault()
        setSaving(true)
        try {
            await updateUserData(profile)
            setEditing(false)
            toast.success('Profile updated successfully')
        } catch (err) {
            toast.error('Update failed')
        }
        setSaving(false)
    }

    const stats = [
        { label: 'Total Requests', value: myRequests.length, icon: FiLayers, color: 'blue' },
        { label: 'Active', value: myRequests.filter(r => ['pending', 'assigned', 'in_progress'].includes(r.status)).length, icon: FiActivity, color: 'indigo' },
        { label: 'Completed', value: myRequests.filter(r => r.status === 'completed').length, icon: FiCheckCircle, color: 'green' },
        { label: 'Experience', value: 'Elite', icon: FiStar, color: 'amber' },
    ]

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-72 bg-slate-900 text-white min-h-screen hidden lg:flex flex-col p-6 sticky top-0">
                <div className="flex items-center space-x-3 mb-10 px-2">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">W</div>
                    <span className="text-xl font-bold tracking-tight">WorkSphere</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {[
                        { id: 'overview', label: 'Dashboard', icon: FiGrid },
                        { id: 'requests', label: 'My Requests', icon: FiActivity },
                        { id: 'profile', label: 'My Profile', icon: FiUser },
                    ].map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all ${
                                activeTab === tab.id 
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                            }`}>
                            <tab.icon size={20} />
                            <span className="font-semibold">{tab.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 bg-white/5 rounded-3xl mb-6">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Premium Support</p>
                    <p className="text-xs text-slate-300 mb-4 opacity-70">Dedicated help for every project.</p>
                    <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Support Chat</button>
                </div>

                <button onClick={logout} className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all mt-auto font-semibold">
                    <FiLogOut size={20} />
                    <span>Logout</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 lg:p-10">
                <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Customer Dashboard</h1>
                        <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-widest opacity-70">Elevating your home service experience</p>
                    </div>
                    <Link to="/services" className="bg-slate-900 text-white px-8 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] flex items-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-slate-200">
                        <FiPlusCircle size={18} /> New Request
                    </Link>
                </header>

                <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                        <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="space-y-10">
                            {/* Banner */}
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-12 text-white relative overflow-hidden">
                                <div className="relative z-10 max-w-xl">
                                    <h2 className="text-4xl font-black mb-4 uppercase tracking-tight">Welcome, {userData?.name?.split(' ')[0]}</h2>
                                    <p className="text-blue-100 font-bold text-lg mb-8 leading-relaxed">Book elite service professionals for your home needs. Verified, tracked, and guaranteed.</p>
                                    <Link to="/services" className="inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:shadow-2xl transition-all">
                                        Explore Services <FiChevronRight />
                                    </Link>
                                </div>
                                <FiStar className="absolute -bottom-10 -right-10 text-white/10 w-64 h-64 rotate-12" />
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                {stats.map((s, i) => (
                                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 group hover:shadow-xl transition-all">
                                        <div className={`w-14 h-14 rounded-2xl bg-${s.color}-50 text-${s.color}-600 flex items-center justify-center mb-6 group-hover:bg-${s.color}-600 group-hover:text-white transition-all`}>
                                            <s.icon size={28} />
                                        </div>
                                        <div className="text-3xl font-black text-slate-900 mb-1">{s.value}</div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                                    <h3 className="text-xl font-black mb-10 flex items-center gap-3 uppercase tracking-tight">
                                        <FiActivity className="text-blue-600" /> Recent Activity
                                    </h3>
                                    <div className="space-y-6">
                                        {myRequests.slice(0, 4).map(req => (
                                            <div key={req.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-[2rem] border border-transparent hover:border-slate-200 transition-all hover:bg-white hover:shadow-lg">
                                                <div>
                                                    <div className="font-black text-slate-900 uppercase text-xs tracking-tight">{req.serviceType}</div>
                                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{req.city} • {new Date(req.createdAt).toLocaleDateString()}</div>
                                                </div>
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_COLORS[req.status]}`}>
                                                    {req.status}
                                                </span>
                                            </div>
                                        ))}
                                        {myRequests.length === 0 && <p className="text-slate-400 text-center py-10 italic font-bold">No requests yet. Start your journey! ✨</p>}
                                    </div>
                                </div>

                                <div className="bg-slate-900 p-10 rounded-[3rem] text-white overflow-hidden relative group">
                                    <h3 className="text-xl font-black mb-4 relative z-10 uppercase tracking-tight">Pro Matching Engine</h3>
                                    <p className="text-slate-400 font-bold mb-8 relative z-10">Your next request will be instantly analyzed and matched with the best top-rated professional in your area.</p>
                                    <div className="space-y-4 relative z-10">
                                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 italic text-sm font-bold">
                                            <FiCheckCircle className="text-green-500" /> 100% Background Checked
                                        </div>
                                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 italic text-sm font-bold">
                                            <FiCheckCircle className="text-green-500" /> Insured Workmanship
                                        </div>
                                    </div>
                                    <FiSettings className="absolute -bottom-10 -right-10 text-white/5 w-64 h-64 animate-spin-slow" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'requests' && (
                        <motion.div key="requests" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
                            <h2 className="text-2xl font-black uppercase tracking-tight mb-8">Service History</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {myRequests.map(req => (
                                    <div key={req.id} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden border-b-8 border-transparent hover:border-b-blue-600">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-16 h-16 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center font-black text-2xl group-hover:bg-blue-600 transition-colors uppercase">
                                                {req.serviceType[0]}
                                            </div>
                                            <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_COLORS[req.status]}`}>
                                                {req.status}
                                            </span>
                                        </div>
                                        <h4 className="text-xl font-black text-slate-900 mb-1 uppercase tracking-tight">{req.serviceType}</h4>
                                        <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-6">Request ID: {req.id.slice(0, 10)}</p>
                                        
                                        <div className="space-y-3 mb-8 border-t border-slate-50 pt-6">
                                            <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest"><FiMapPin className="text-blue-500" /> {req.address}</div>
                                            <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest"><FiCalendar className="text-blue-500" /> {req.preferredDate}</div>
                                            <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest"><FiClock className="text-blue-500" /> {req.preferredTime}</div>
                                        </div>

                                        {req.assignedWorkerName ? (
                                            <div className="bg-slate-900 p-5 rounded-2xl flex items-center justify-between text-white">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-white text-slate-900 rounded-xl flex items-center justify-center font-black uppercase">{req.assignedWorkerName[0]}</div>
                                                    <div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Specialist</div>
                                                        <div className="text-sm font-black uppercase mt-1">{req.assignedWorkerName}</div>
                                                    </div>
                                                </div>
                                                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"><FiPhone size={14} /></button>
                                            </div>
                                        ) : (
                                            <div className="bg-slate-50 p-5 rounded-2xl border border-dashed border-slate-200 text-center">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Awaiting Specialist Match</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'profile' && (
                        <motion.div key="profile" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-4xl">
                            <h2 className="text-2xl font-black uppercase tracking-tight mb-8">Personal Records</h2>
                            <form onSubmit={handleSaveProfile} className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm relative">
                                <div className="absolute top-10 right-10 flex gap-3">
                                    {!editing ? (
                                        <button type="button" onClick={() => setEditing(true)} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all shadow-xl">Edit Specs</button>
                                    ) : (
                                        <>
                                            <button type="button" onClick={() => setEditing(false)} className="bg-slate-50 text-slate-400 px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-100 transition-all">Abort</button>
                                            <button type="submit" disabled={saving} className="bg-green-600 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-green-700 transition-all shadow-xl shadow-green-100">{saving ? 'Syncing...' : 'Save Sync'}</button>
                                        </>
                                    )}
                                </div>

                                <div className="grid md:grid-cols-2 gap-8 pt-10">
                                    {[
                                        { label: 'Full Identity', key: 'name', type: 'text' },
                                        { label: 'E-Mail (Primary)', key: 'email', type: 'email', disabled: true, value: user?.email },
                                        { label: 'Comms Link', key: 'phone', type: 'tel' },
                                        { label: 'Hub City', key: 'city', type: 'text' },
                                    ].map(field => (
                                        <div key={field.key} className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{field.label}</label>
                                            {editing && !field.disabled ? (
                                                <input required type={field.type} value={profile[field.key] || ''} onChange={e => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                                                    className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold" />
                                            ) : (
                                                <div className="p-6 bg-slate-50 rounded-[2.5rem] font-bold text-slate-800 italic uppercase text-sm border border-transparent">
                                                    {field.value || userData?.[field.key] || 'Not Configured'}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    <div className="md:col-span-2 space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Deployment Address</label>
                                        {editing ? (
                                            <input required type="text" value={profile.address || ''} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))}
                                                className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-blue-500 font-bold" />
                                        ) : (
                                            <div className="p-6 bg-slate-50 rounded-[2.5rem] font-bold text-slate-800 italic uppercase text-sm border border-transparent">
                                                {userData?.address || 'Not Configured'}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    )
}

export default CustomerDashboard
