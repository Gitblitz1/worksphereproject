import { useState, useEffect } from 'react'
import { db } from '../services/firebase'
import { collection, query, orderBy, onSnapshot, addDoc, where } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    FiSearch, FiMapPin, FiClock, FiBriefcase, 
    FiFilter, FiCheckCircle, FiSend, FiInfo,
    FiChevronRight, FiGrid, FiList, FiStar
} from 'react-icons/fi'
import toast from 'react-hot-toast'

function JobPortal() {
    const { user, userData } = useAuth()
    const [jobs, setJobs] = useState([])
    const [applications, setApplications] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [activeTab, setActiveTab] = useState('browse') // browse, my-applications
    const [filterType, setFilterType] = useState('All')

    useEffect(() => {
        const jobsQuery = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'))
        const unsubJobs = onSnapshot(jobsQuery, (snap) => {
            setJobs(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
            setLoading(false)
        })

        if (user) {
            const appsQuery = query(collection(db, 'applications'), where('workerId', '==', user.uid))
            const unsubApps = onSnapshot(appsQuery, (snap) => {
                setApplications(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
            })
            return () => { unsubJobs(); unsubApps() }
        }

        return () => unsubJobs()
    }, [user])

    const handleApply = async (job) => {
        if (applications.find(app => app.jobId === job.id)) {
            toast.error('You already applied for this job!')
            return
        }

        try {
            await addDoc(collection(db, 'applications'), {
                jobId: job.id,
                jobTitle: job.title,
                company: job.company,
                workerId: user.uid,
                workerName: userData.name,
                status: 'pending',
                appliedAt: new Date().toISOString()
            })
            toast.success(`Application sent for ${job.title}!`)
        } catch (err) {
            toast.error('Failed to send application. Try again.')
        }
    }

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.location?.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesType = filterType === 'All' || job.type === filterType
        return matchesSearch && matchesType
    })

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase">Opportunities Hub</h1>
                    <p className="text-slate-500 text-lg">Find your next high-value project with WorkSphere</p>
                </header>

                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Sidebar / Filters */}
                    <aside className="w-full lg:w-80 shrink-0 space-y-8">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <FiFilter className="text-blue-600" /> Filter Jobs
                            </h3>
                            <div className="space-y-4">
                                {['All', 'Full-time', 'Part-time', 'Contract'].map(type => (
                                    <button 
                                        key={type}
                                        onClick={() => setFilterType(type)}
                                        className={`w-full text-left px-5 py-3.5 rounded-2xl font-bold transition-all ${
                                            filterType === type 
                                                ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                                                : 'text-slate-500 hover:bg-slate-50'
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-blue-600 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                            <FiStar className="absolute -top-4 -right-4 text-white/10 w-40 h-40 rotate-12 group-hover:rotate-45 transition-transform duration-700" />
                            <h4 className="text-2xl font-black mb-4 relative z-10">Verified Status</h4>
                            <p className="text-blue-100 text-sm mb-6 relative z-10">Verified workers get 3x more visibility and exclusive access to enterprise jobs.</p>
                            <button className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-bold text-sm shadow-lg relative z-10">Get Verified</button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1 space-y-8">
                        <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-[2.5rem] shadow-sm border border-slate-100">
                            <div className="flex-1 relative">
                                <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="Search by role, city, or company..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-16 pr-6 py-5 bg-slate-50 rounded-[2rem] border border-transparent focus:border-blue-500 outline-none transition-all font-bold"
                                />
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setActiveTab('browse')} className={`px-8 py-5 rounded-[2rem] font-bold transition-all ${activeTab === 'browse' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>Explore</button>
                                <button onClick={() => setActiveTab('my-applications')} className={`px-8 py-5 rounded-[2rem] font-bold transition-all ${activeTab === 'my-applications' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>Applied</button>
                            </div>
                        </div>

                        {activeTab === 'browse' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {filteredJobs.map(job => (
                                    <motion.div 
                                        key={job.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group border-b-8 border-b-transparent hover:border-b-blue-600"
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-xl text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors uppercase">
                                                {job.title[0]}
                                            </div>
                                            <span className="px-4 py-1.5 bg-green-50 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-full">New Batch</span>
                                        </div>
                                        <h3 className="text-xl font-black text-slate-900 mb-1">{job.title}</h3>
                                        <p className="text-blue-600 font-bold mb-6 italic">{job.company}</p>
                                        
                                        <div className="space-y-3 mb-10 pb-6 border-b border-slate-50">
                                            <div className="flex items-center gap-2 text-sm font-bold text-slate-500"><FiMapPin className="text-slate-300" /> {job.location}</div>
                                            <div className="flex items-center gap-2 text-sm font-bold text-slate-500"><FiClock className="text-slate-300" /> {job.type}</div>
                                            <div className="text-slate-900 font-black text-lg mt-2">₹{job.salary} / Month</div>
                                        </div>

                                        <button 
                                            onClick={() => handleApply(job)}
                                            disabled={applications.find(app => app.jobId === job.id)}
                                            className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                                                applications.find(app => app.jobId === job.id)
                                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                    : 'bg-slate-900 text-white hover:bg-blue-600 shadow-lg shadow-slate-200'
                                            }`}
                                        >
                                            {applications.find(app => app.jobId === job.id) ? 'Application Sent' : 'Fast Apply'}
                                        </button>
                                    </motion.div>
                                ))}
                                {filteredJobs.length === 0 && !loading && (
                                    <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                                        <div className="text-6xl mb-4">🔍</div>
                                        <p className="text-slate-400 font-bold">No jobs match your criteria. Try adjusting filters.</p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {applications.map(app => (
                                    <div key={app.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-blue-600"><FiBriefcase size={20} /></div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{app.jobTitle}</h4>
                                                <p className="text-xs text-slate-400 font-bold">{app.company} • Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                            app.status === 'pending' ? 'bg-amber-50 text-amber-600' : 
                                            app.status === 'rejected' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                                        }`}>
                                            {app.status}
                                        </span>
                                    </div>
                                ))}
                                {applications.length === 0 && (
                                    <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
                                        <p className="text-slate-400 font-bold italic">You haven't applied for any jobs yet.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JobPortal
