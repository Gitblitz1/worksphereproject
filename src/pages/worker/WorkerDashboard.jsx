import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../services/firebase'
import { collection, query, where, onSnapshot, updateDoc, doc, orderBy } from 'firebase/firestore'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FiLogOut, FiHome, FiTool, FiCalendar, FiClock, FiCheckCircle,
    FiStar, FiEdit3, FiSave, FiMapPin, FiPhone, FiUser, FiBook,
    FiChevronRight, FiAlertCircle, FiBriefcase, FiToggleLeft, FiToggleRight,
    FiAward, FiInfo, FiList, FiTrendingUp, FiCheck, FiGrid, FiActivity, FiSearch
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import WorkerProfileBuilder from '../../components/WorkerProfileBuilder'
import WorkerProfile from './WorkerProfile'

const STATUS_COLORS = {
    pending: 'text-amber-600 bg-amber-50',
    assigned: 'text-blue-600 bg-blue-50',
    in_progress: 'text-purple-600 bg-purple-50',
    completed: 'text-green-600 bg-green-50',
    cancelled: 'text-red-600 bg-red-50',
}

const HOW_TO_GUIDE = [
    { step: '01', icon: '👤', title: 'Identity Hub', desc: 'Seal your professional specs — service core, years of field mastery, and contact link.' },
    { step: '02', icon: '📅', title: 'Deployment Slot', icon_r: FiCalendar, desc: 'Signal your active engagement windows in the Availability terminal.' },
    { step: '03', icon: '✅', title: 'Elite Status', icon_r: FiShield, desc: 'Await Super Admin authorization for priority high-value assignment streams.' },
    { step: '04', icon: '📋', title: 'Mission Intel', icon_r: FiBriefcase, desc: 'Admin will direct-assign missions matching your verified skill core.' },
]

import { FiShield } from 'react-icons/fi'

function WorkerDashboard() {
    const { user, userData, logout } = useAuth()
    const [activeTab, setActiveTab] = useState('jobs')
    const [myJobs, setMyJobs] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!user) return
        const q = query(
            collection(db, 'serviceRequests'), 
            where('assignedWorkerId', '==', user.uid),
            orderBy('createdAt', 'desc')
        )
        const unsub = onSnapshot(q, snap => {
            setMyJobs(snap.docs.map(d => ({ id: d.id, ...d.data() })))
            setLoading(false)
        })
        return () => unsub()
    }, [user])

    const updateJobStatus = async (jobId, status) => {
        try {
            await updateDoc(doc(db, 'serviceRequests', jobId), { 
                status, 
                updatedAt: new Date().toISOString() 
            })
            toast.success(`Mission status: ${status.toUpperCase()}`)
        } catch (err) {
            toast.error('Sync failed')
        }
    }

    if (!userData?.profileComplete) {
        return <WorkerProfileBuilder />
    }

    const activeJobsCount = myJobs.filter(j => ['assigned', 'in_progress'].includes(j.status)).length
    const completedJobsCount = myJobs.filter(j => j.status === 'completed').length

    const stats = [
        { label: 'Active Missions', value: activeJobsCount, icon: FiActivity, color: 'blue' },
        { label: 'Total Success', value: completedJobsCount, icon: FiCheckCircle, color: 'green' },
        { label: 'Pro Rating', value: userData?.rating || '5.0', icon: FiStar, color: 'amber' },
        { label: 'Tier', value: userData?.isVerified ? 'Elite' : 'Pioneer', icon: FiAward, color: 'purple' },
    ]

    return (
        <div className="min-h-screen bg-slate-50 flex font-display">
            {/* Sidebar */}
            <aside className="w-72 bg-slate-900 text-white min-h-screen hidden lg:flex flex-col p-6 sticky top-0">
                <div className="flex items-center space-x-3 mb-12 px-2">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl uppercase">W</div>
                    <span className="text-xl font-bold tracking-tight">WorkSphere Pro</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {[
                        { id: 'jobs', label: 'My Missions', icon: FiBriefcase },
                        { id: 'guide', label: 'Success Guide', icon: FiBook },
                        { id: 'profile', label: 'Pro Specs', icon: FiUser },
                        { id: 'availability', label: 'Availability', icon: FiCalendar },
                    ].map(tab => (
                        <button 
                            key={tab.id} 
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all ${
                                activeTab === tab.id 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' 
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <tab.icon size={20} />
                            <span className="font-semibold uppercase text-[10px] tracking-widest">{tab.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 bg-white/5 rounded-3xl mb-6">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Enterprise Access</p>
                    <p className="text-xs text-slate-300 mb-4 opacity-70">Verified pros earn 3x more.</p>
                    {userData?.isVerified ? (
                        <div className="flex items-center gap-2 text-green-500 text-[10px] font-black uppercase tracking-widest bg-green-500/10 p-2 rounded-xl">
                            <FiCheckCircle size={14} /> Authorized
                        </div>
                    ) : (
                        <button className="w-full py-2.5 bg-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Get Verified</button>
                    )}
                </div>

                <button onClick={logout} className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all mt-auto font-semibold">
                    <FiLogOut size={20} />
                    <span className="uppercase text-[10px] tracking-widest">Terminate Session</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 lg:p-10">
                <header className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Mission Control</h1>
                        <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-widest opacity-70">Specialist: {userData?.name}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-[1.5rem] border border-slate-100 shadow-sm">
                            <span className={`w-2.5 h-2.5 rounded-full ${userData?.isAvailable ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></span>
                            <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{userData?.isAvailable ? 'Sync Active' : 'Offline'}</span>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((s, i) => (
                        <div key={i} className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 group hover:shadow-xl transition-all border-b-8 border-b-transparent hover:border-b-indigo-600">
                            <div className={`w-14 h-14 rounded-2xl bg-${s.color}-50 text-${s.color}-600 flex items-center justify-center mb-6 transition-all group-hover:bg-slate-900 group-hover:text-white`}>
                                <s.icon size={28} />
                            </div>
                            <div className="text-3xl font-black text-slate-900 mb-1">{s.value}</div>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
                        </div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'jobs' && (
                        <motion.div key="jobs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Assigned Missions</h2>
                                <span className="bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {activeJobsCount} ACTIVE
                                </span>
                            </div>
                            
                            {myJobs.length === 0 ? (
                                <div className="bg-white rounded-[4rem] p-24 text-center border-2 border-dashed border-slate-100">
                                    <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                                        <FiBriefcase size={40} className="text-slate-200" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase">No Active Missions</h3>
                                    <p className="text-slate-400 font-bold max-w-sm mx-auto italic uppercase text-[10px] tracking-widest">Sync with Admin for next dispatch.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                    {myJobs.map((job, i) => (
                                        <motion.div 
                                            key={job.id} 
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all group relative overflow-hidden"
                                        >
                                            <div className="flex items-start justify-between mb-8">
                                                <div>
                                                    <h4 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tight">{job.serviceType}</h4>
                                                    <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest opacity-70 italic">Client: {job.userName}</p>
                                                </div>
                                                <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_COLORS[job.status]}`}>
                                                    {job.status}
                                                </span>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-6 mb-10 pb-8 border-b border-slate-50">
                                                <div className="flex items-center space-x-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                    <FiCalendar className="text-indigo-500" />
                                                    <span>{job.preferredDate}</span>
                                                </div>
                                                <div className="flex items-center space-x-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                    <FiClock className="text-indigo-500" />
                                                    <span>{job.preferredTime}</span>
                                                </div>
                                                <div className="col-span-2 flex items-center space-x-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                    <FiMapPin className="text-indigo-500" />
                                                    <span className="truncate">{job.address}</span>
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                {job.status === 'assigned' && (
                                                    <button 
                                                        onClick={() => updateJobStatus(job.id, 'in_progress')}
                                                        className="flex-1 bg-slate-900 text-white py-5 rounded-3xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-600 transition-all flex items-center justify-center space-x-3 shadow-xl shadow-slate-200"
                                                    >
                                                        <span>Initiate Deployment</span>
                                                        <FiChevronRight size={18} />
                                                    </button>
                                                )}
                                                {job.status === 'in_progress' && (
                                                    <button 
                                                        onClick={() => updateJobStatus(job.id, 'completed')}
                                                        className="flex-1 bg-green-600 text-white py-5 rounded-3xl font-black uppercase tracking-widest text-[10px] hover:bg-green-700 transition-all flex items-center justify-center space-x-3 shadow-xl shadow-green-100"
                                                    >
                                                        <FiCheckCircle size={18} />
                                                        <span>Mark Mission Complete</span>
                                                    </button>
                                                )}
                                                <button className="p-5 bg-slate-50 text-slate-400 rounded-3xl hover:bg-slate-100 transition-all"><FiPhone size={18} /></button>
                                            </div>
                                            <div className="absolute -bottom-10 -right-10 text-slate-50/50 text-8xl font-black opacity-5 group-hover:opacity-10 transition-opacity select-none">{i + 1}</div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'guide' && (
                       <motion.div key="guide" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-10">
                           <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Success Roadmap</h2>
                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                               {HOW_TO_GUIDE.map((item, i) => (
                                   <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all">
                                       <div className="absolute top-0 right-0 p-6 font-black text-slate-50 transition-colors group-hover:text-indigo-50/50 text-7xl select-none">
                                           {item.step}
                                       </div>
                                       <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-[1.5rem] flex items-center justify-center text-4xl mb-8 relative z-10">
                                           {item.icon}
                                       </div>
                                       <h3 className="text-xl font-black text-slate-900 mb-3 relative z-10 uppercase tracking-tight leading-none">{item.title}</h3>
                                       <p className="text-[10px] font-bold text-slate-400 leading-relaxed relative z-10 uppercase tracking-widest">{item.desc}</p>
                                   </div>
                               ))}
                           </div>
                       </motion.div>
                    )}

                    {activeTab === 'profile' && (
                        <div className="bg-white rounded-[4rem] border border-slate-100 shadow-sm overflow-hidden">
                             <WorkerProfile isComponent={true} />
                        </div>
                    )}

                    {activeTab === 'availability' && (
                        <div className="bg-white rounded-[4rem] border border-slate-100 shadow-sm overflow-hidden p-12 lg:p-16">
                             <div className="flex justify-between items-center mb-12">
                                 <div>
                                     <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Deployment Radar</h3>
                                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Manage your active service windows</p>
                                 </div>
                                 <button onClick={() => setActiveTab('profile')} className="px-6 py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><FiEdit3 /> Sync Logic</button>
                             </div>
                             
                             <div className="space-y-12">
                                <div className="flex flex-wrap gap-4">
                                    {DAYS.map(day => (
                                        <div key={day}
                                            className={`px-6 py-4 rounded-2xl border-2 transition-all font-black uppercase text-[10px] tracking-widest ${
                                                userData?.availability?.[day] 
                                                ? 'border-green-600 bg-green-50 text-green-600' 
                                                : 'border-slate-50 text-slate-300 opacity-50'
                                            }`}>
                                            {day}
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-50 p-10 rounded-[2.5rem]">
                                    <div className="space-y-3">
                                        <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active From</label>
                                        <div className="flex items-center gap-3 text-slate-900 font-black uppercase text-xl"><FiClock className="text-indigo-500" /> {userData?.workingHours?.start || '09:00'}</div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active Until</label>
                                        <div className="flex items-center gap-3 text-slate-900 font-black uppercase text-xl"><FiClock className="text-indigo-500" /> {userData?.workingHours?.end || '18:00'}</div>
                                    </div>
                                </div>
                                
                                <div className="p-8 bg-indigo-50 rounded-[2rem] border border-indigo-100 flex items-start gap-4">
                                    <FiInfo className="text-indigo-600 mt-1" size={20} />
                                    <div>
                                        <p className="text-xs font-bold text-indigo-900 uppercase tracking-tight mb-1">Availability Logic</p>
                                        <p className="text-[10px] text-indigo-600/70 font-bold leading-relaxed uppercase">Update your schedule in the Pro Specs terminal to sync with the central dispatch radar.</p>
                                    </div>
                                </div>
                             </div>
                        </div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    )
}

export default WorkerDashboard
