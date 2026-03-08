import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { db } from '../../services/firebase'
import { collection, getDocs, doc, updateDoc, query, orderBy, onSnapshot, addDoc, deleteDoc } from 'firebase/firestore'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FiUsers, FiTool, FiClipboard, FiCheckCircle, FiClock,
    FiAlertCircle, FiLogOut, FiSearch, FiFilter, FiBriefcase,
    FiMapPin, FiPhone, FiStar, FiEye, FiRefreshCw, FiBarChart2,
    FiUserCheck, FiXCircle, FiEdit3, FiHome, FiPlus, FiTrash2,
    FiChevronRight, FiGrid, FiActivity, FiSettings, FiFileText
} from 'react-icons/fi'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
    pending: 'text-amber-600 bg-amber-50',
    assigned: 'text-blue-600 bg-blue-50',
    in_progress: 'text-purple-600 bg-purple-50',
    completed: 'text-green-600 bg-green-50',
    cancelled: 'text-red-600 bg-red-50',
    approved: 'text-green-600 bg-green-100',
    rejected: 'text-red-600 bg-red-100',
}

function AdminDashboard() {
    const { user, userData, logout } = useAuth()
    const [activeTab, setActiveTab] = useState('overview')
    const [requests, setRequests] = useState([])
    const [workers, setWorkers] = useState([])
    const [customers, setCustomers] = useState([])
    const [jobs, setJobs] = useState([])
    const [applications, setApplications] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    
    // Modals
    const [selectedRequest, setSelectedRequest] = useState(null)
    const [assignModal, setAssignModal] = useState(false)
    const [jobModal, setJobModal] = useState(false)
    const [newJob, setNewJob] = useState({ title: '', company: 'WorkSphere', location: '', type: 'Full-time', salary: '', description: '' })

    useEffect(() => {
        const unsubRequests = onSnapshot(query(collection(db, 'serviceRequests'), orderBy('createdAt', 'desc')), snap => {
            setRequests(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        })

        const unsubUsers = onSnapshot(collection(db, 'users'), snap => {
            const allUsers = snap.docs.map(d => ({ id: d.id, ...d.data() }))
            setWorkers(allUsers.filter(u => u.role === 'worker'))
            setCustomers(allUsers.filter(u => u.role === 'customer'))
        })

        const unsubJobs = onSnapshot(query(collection(db, 'jobs'), orderBy('createdAt', 'desc')), snap => {
            setJobs(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        })

        const unsubApps = onSnapshot(query(collection(db, 'applications'), orderBy('appliedAt', 'desc')), snap => {
            setApplications(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        })

        setLoading(false)
        return () => { unsubRequests(); unsubUsers(); unsubJobs(); unsubApps() }
    }, [])

    const assignWorker = async (requestId, workerId) => {
        const worker = workers.find(w => w.id === workerId)
        try {
            await updateDoc(doc(db, 'serviceRequests', requestId), {
                assignedWorkerId: workerId,
                assignedWorkerName: worker.name,
                status: 'assigned',
                updatedAt: new Date().toISOString(),
            })
            toast.success(`Assigned to ${worker.name}`)
            setAssignModal(false)
        } catch (err) { toast.error('Assignment failed') }
    }

    const postJob = async (e) => {
        e.preventDefault()
        try {
            await addDoc(collection(db, 'jobs'), { ...newJob, createdAt: new Date().toISOString() })
            toast.success('Job posted successfully!')
            setJobModal(false)
            setNewJob({ title: '', company: 'WorkSphere', location: '', type: 'Full-time', salary: '', description: '' })
        } catch (err) { toast.error('Failed to post job') }
    }

    const deleteJob = async (id) => {
        if (!window.confirm('Delete this job?')) return
        try {
            await deleteDoc(doc(db, 'jobs', id))
            toast.success('Job deleted')
        } catch (err) { toast.error('Delete failed') }
    }

    const updateAppStatus = async (id, status) => {
        await updateDoc(doc(db, 'applications', id), { status })
        toast.success(`Application ${status}`)
    }

    const verifyWorker = async (id, status) => {
        await updateDoc(doc(db, 'users', id), { isVerified: status })
        toast.success(status ? 'Worker Verified' : 'Verification Revoked')
    }

    const stats = [
        { label: 'Active Requests', value: requests.filter(r => r.status !== 'completed').length, icon: FiActivity, color: 'blue' },
        { label: 'Job Apps', value: applications.filter(a => a.status === 'pending').length, icon: FiFileText, color: 'purple' },
        { label: 'Total Workers', value: workers.length, icon: FiTool, color: 'indigo' },
        { label: 'Customers', value: customers.length, icon: FiUsers, color: 'pink' },
    ]

    return (
        <div className="min-h-screen bg-slate-50 flex font-display">
            {/* Sidebar */}
            <aside className="w-72 bg-slate-900 text-white min-h-screen hidden lg:flex flex-col p-6 sticky top-0">
                <div className="flex items-center space-x-3 mb-10 px-2">
                    <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center font-bold text-xl">A</div>
                    <span className="text-xl font-bold tracking-tight">Admin Console</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {[
                        { id: 'overview', label: 'Dashboard', icon: FiGrid },
                        { id: 'requests', label: 'Service Requests', icon: FiClipboard },
                        { id: 'workers', label: 'Workers', icon: FiTool },
                        { id: 'applications', label: 'Job Applications', icon: FiFileText },
                        { id: 'jobs', label: 'Job Board', icon: FiBriefcase },
                        { id: 'customers', label: 'Users/Customers', icon: FiUsers },
                    ].map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all ${
                                activeTab === tab.id 
                                ? 'bg-red-600 text-white shadow-lg shadow-red-900/40' 
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                            }`}>
                            <tab.icon size={20} />
                            <span className="font-semibold">{tab.label}</span>
                        </button>
                    ))}
                </nav>

                <button onClick={logout} className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all mt-auto font-semibold">
                    <FiLogOut size={20} />
                    <span>Logout</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 lg:p-10">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">{activeTab}</h1>
                        <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-widest leading-none">Super Admin Control Center</p>
                    </div>
                    <div className="flex items-center space-x-4 bg-white p-3 rounded-3xl border border-slate-100 shadow-sm">
                        <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
                            {userData?.email?.charAt(0).toUpperCase()}
                        </div>
                        <div className="pr-4">
                            <div className="text-sm font-bold text-slate-800">{userData?.name || 'Admin'}</div>
                            <div className="text-[10px] font-black text-red-500 uppercase tracking-widest leading-none">Super Admin</div>
                        </div>
                    </div>
                </header>

                {activeTab === 'overview' && (
                    <div className="space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {stats.map((s, i) => (
                                <div key={i} className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 relative overflow-hidden group">
                                    <div className={`w-14 h-14 rounded-2xl bg-${s.color}-50 text-${s.color}-600 flex items-center justify-center mb-6`}>
                                        <s.icon size={28} />
                                    </div>
                                    <div className="text-3xl font-black text-slate-900 mb-1">{s.value}</div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                                <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                                    <FiActivity className="text-blue-600" /> RECENT PULSE
                                </h3>
                                <div className="space-y-5">
                                    {requests.slice(0, 5).map(req => (
                                        <div key={req.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-3xl group transition-all hover:bg-white hover:shadow-xl hover:shadow-slate-100 border border-transparent hover:border-slate-100">
                                            <div>
                                                <div className="font-black text-slate-900 uppercase text-xs tracking-tight">{req.serviceType}</div>
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{req.userName} • {req.city}</div>
                                            </div>
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_COLORS[req.status] || STATUS_COLORS.pending}`}>
                                                {req.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                                <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                                    <FiUserCheck className="text-amber-600" /> VERIFICATION QUEUE
                                </h3>
                                <div className="space-y-5">
                                    {workers.filter(w => !w.isVerified).slice(0, 5).map(w => (
                                        <div key={w.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-3xl">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-slate-800 shadow-sm">{w.name?.[0]}</div>
                                                <div>
                                                    <div className="font-black text-slate-900 text-sm uppercase tracking-tight">{w.name}</div>
                                                    <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-0.5">{w.serviceType}</div>
                                                </div>
                                            </div>
                                            <button onClick={() => verifyWorker(w.id, true)} className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg">Verify</button>
                                        </div>
                                    ))}
                                    {workers.filter(w => !w.isVerified).length === 0 && <p className="text-slate-400 text-center py-10 italic font-bold">All pros verified! ✨</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'requests' && (
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-tight">Active Queue</h3>
                                <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Service request management</p>
                            </div>
                            <div className="relative">
                                <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input type="text" placeholder="Search parameters..." 
                                    className="pl-16 pr-8 py-5 rounded-3xl bg-white border border-slate-100 focus:ring-2 focus:ring-red-500 outline-none w-96 text-sm font-bold shadow-sm"
                                    onChange={(e) => setSearchQuery(e.target.value)} />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    <tr>
                                        <th className="px-10 py-6 text-left">Customer</th>
                                        <th className="px-10 py-6 text-left">Service/Details</th>
                                        <th className="px-10 py-6 text-left">Location</th>
                                        <th className="px-10 py-6 text-left">Status</th>
                                        <th className="px-10 py-6 text-center">Operation</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {requests.filter(r => r.serviceType?.toLowerCase().includes(searchQuery.toLowerCase()) || r.userName?.toLowerCase().includes(searchQuery.toLowerCase())).map(req => (
                                        <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-10 py-8">
                                                <div className="font-black text-slate-900 text-sm uppercase">{req.userName}</div>
                                                <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">{req.userPhone}</div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="font-black text-blue-600 text-sm uppercase">{req.serviceType}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{req.preferredDate} • {req.preferredTime}</div>
                                            </td>
                                            <td className="px-10 py-8 text-xs font-black text-slate-500 uppercase tracking-widest">{req.city}</td>
                                            <td className="px-10 py-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_COLORS[req.status] || STATUS_COLORS.pending}`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-center">
                                                {req.status === 'pending' ? (
                                                    <button onClick={() => { setSelectedRequest(req); setAssignModal(true) }} 
                                                        className="bg-red-600 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 shadow-xl shadow-red-500/20 transition-all">
                                                        Assign Pro
                                                    </button>
                                                ) : (
                                                    <div className="flex flex-col items-center">
                                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assigned Specialist</span>
                                                        <span className="text-xs font-black text-slate-900 uppercase mt-1">{req.assignedWorkerName}</span>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'applications' && (
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-slate-100 bg-slate-50/30">
                            <h3 className="text-2xl font-black uppercase tracking-tight">Job Applications</h3>
                            <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mt-1">Review worker requests for open roles</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    <tr>
                                        <th className="px-10 py-6 text-left">Worker</th>
                                        <th className="px-10 py-6 text-left">Job Opportunity</th>
                                        <th className="px-10 py-6 text-left">Applied On</th>
                                        <th className="px-10 py-6 text-left">Status</th>
                                        <th className="px-10 py-6 text-center">Decision</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {applications.map(app => (
                                        <tr key={app.id}>
                                            <td className="px-10 py-8">
                                                <div className="font-black text-slate-900 uppercase text-sm">{app.workerName}</div>
                                                <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">ID: {app.workerId?.slice(0, 8)}</div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="font-black text-blue-600 uppercase text-sm">{app.jobTitle}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">{app.company}</div>
                                            </td>
                                            <td className="px-10 py-8 text-xs font-bold text-slate-500">{new Date(app.appliedAt).toLocaleDateString()}</td>
                                            <td className="px-10 py-8">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${STATUS_COLORS[app.status]}`}>
                                                    {app.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-center flex items-center justify-center gap-2">
                                                {app.status === 'pending' ? (
                                                    <>
                                                        <button onClick={() => updateAppStatus(app.id, 'approved')} className="p-3 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all"><FiCheckCircle /></button>
                                                        <button onClick={() => updateAppStatus(app.id, 'rejected')} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><FiXCircle /></button>
                                                    </>
                                                ) : (
                                                    <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Finalized</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'jobs' && (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-black uppercase tracking-tight">Active Opportunities</h3>
                                <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mt-1">Marketplace listings for workers</p>
                            </div>
                            <button onClick={() => setJobModal(true)} className="bg-slate-900 text-white px-8 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] flex items-center gap-3 hover:bg-red-600 transition-all shadow-xl shadow-slate-200">
                                <FiPlus size={16} /> Broadcast Role
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {jobs.map(job => (
                                <div key={job.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative group overflow-hidden border-b-8 border-transparent hover:border-b-red-600 transition-all">
                                    <button onClick={() => deleteJob(job.id)} className="absolute top-8 right-8 p-3 text-slate-200 hover:text-red-600 transition-colors">
                                        <FiTrash2 size={20} />
                                    </button>
                                    <div className="w-16 h-16 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center font-black text-2xl mb-8 group-hover:bg-red-600 transition-colors">W</div>
                                    <h4 className="text-xl font-black text-slate-900 mb-1 uppercase tracking-tight">{job.title}</h4>
                                    <p className="text-blue-600 font-bold text-sm mb-6 uppercase tracking-widest">{job.company}</p>
                                    <div className="space-y-3 mb-10 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                        <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl"><FiMapPin className="text-red-500" /> {job.location}</div>
                                        <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl"><FiClock className="text-blue-500" /> {job.type}</div>
                                        <div className="text-slate-900 text-lg font-black mt-4">₹{job.salary} <span className="text-[10px] text-slate-400">/ MONTHLY</span></div>
                                    </div>
                                    <p className="text-[10px] text-slate-400 leading-relaxed font-bold italic line-clamp-2">"{job.description}"</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {activeTab === 'workers' && (
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-slate-100 bg-slate-50/30">
                            <h3 className="text-2xl font-black uppercase tracking-tight">System Specialists</h3>
                            <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mt-1">Verified service professionals directory</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    <tr>
                                        <th className="px-10 py-6 text-left">Specialist</th>
                                        <th className="px-10 py-6 text-left">Service Core</th>
                                        <th className="px-10 py-6 text-left">Access Status</th>
                                        <th className="px-10 py-6 text-center">Operation</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {workers.map(w => (
                                        <tr key={w.id} className="hover:bg-slate-50/50 transition-all">
                                            <td className="px-10 py-8">
                                                <div className="font-black text-slate-900 uppercase text-sm">{w.name}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{w.email}</div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full inline-block">{w.serviceType}</div>
                                            </td>
                                            <td className="px-10 py-8">
                                                {w.isVerified ? (
                                                    <span className="text-green-600 bg-green-50 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-100 italic">verified pro</span>
                                                ) : (
                                                    <span className="text-amber-600 bg-amber-50 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-100 italic">onboarding</span>
                                                )}
                                            </td>
                                            <td className="px-10 py-8 text-center">
                                                <button onClick={() => verifyWorker(w.id, !w.isVerified)} className={`text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-2xl transition-all border-2 ${w.isVerified ? 'border-red-100 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600' : 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'}`}>
                                                    {w.isVerified ? 'Revoke Elite Access' : 'Authorize Pro'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'customers' && (
                    <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-slate-100 bg-slate-50/30">
                            <h3 className="text-2xl font-black uppercase tracking-tight">Active Users</h3>
                            <p className="text-[10px] font-black text-slate-400 tracking-widest uppercase mt-1">Platform customer base</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <tbody className="divide-y divide-slate-100">
                                    {customers.map(c => (
                                        <tr key={c.id}>
                                            <td className="px-10 py-8 flex items-center gap-6">
                                                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black">{c.name?.[0]}</div>
                                                <div>
                                                    <div className="font-black text-slate-900 uppercase text-sm">{c.name}</div>
                                                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{c.email}</div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Location: {c.city || 'Not Shared'}</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>

            {/* Modals Implementation */}
            <AnimatePresence>
                {jobModal && (
                    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[9999] flex items-center justify-center p-4">
                        <motion.form onSubmit={postJob} initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-[4rem] p-12 max-w-2xl w-full shadow-2xl relative border border-slate-100">
                            <button type="button" onClick={() => setJobModal(false)} className="absolute top-10 right-10 text-slate-300 hover:text-slate-900 transition-colors"><FiXCircle size={32} /></button>
                            <h3 className="text-3xl font-black mb-10 uppercase tracking-tight">Broadcast Elite Role</h3>
                            <div className="space-y-5 mb-12">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Role Title</label>
                                    <input required type="text" placeholder="e.g. Master Electrician" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-red-500 font-bold" />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Location</label>
                                        <input required type="text" placeholder="e.g. Mumbai" value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-red-500 font-bold" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Engagement</label>
                                        <select value={newJob.type} onChange={e => setNewJob({...newJob, type: e.target.value})} className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-red-500 font-bold appearance-none bg-white">
                                            <option>Full-time</option><option>Contract</option><option>Part-time</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Package (Monthly)</label>
                                    <input required type="text" placeholder="e.g. 45,000" value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-red-500 font-bold" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Scope & Requirements</label>
                                    <textarea required rows="4" placeholder="Describe the mission..." value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} className="w-full p-6 bg-slate-50 rounded-[2rem] border border-transparent outline-none focus:border-red-500 font-bold resize-none" />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-2xl shadow-slate-200">Initiate Broadcast</button>
                        </motion.form>
                    </div>
                )}

                {assignModal && selectedRequest && (
                    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[9999] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
                            className="bg-white rounded-[4rem] p-12 max-w-2xl w-full shadow-2xl border border-slate-100">
                            <div className="flex justify-between items-start mb-10">
                                <div>
                                    <h3 className="text-3xl font-black uppercase tracking-tight">Elite Specialist Matching</h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{selectedRequest.serviceType} IN {selectedRequest.city}</span>
                                    </div>
                                </div>
                                <button onClick={() => setAssignModal(false)} className="text-slate-300 hover:text-slate-900 transition-colors"><FiXCircle size={32} /></button>
                            </div>
                            
                            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
                                {workers.filter(w => w.isAvailable && w.isVerified).map(w => {
                                    const sameCity = w.city?.toLowerCase() === selectedRequest.city?.toLowerCase()
                                    return (
                                        <div key={w.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2.5rem] border border-transparent hover:border-red-500 transition-all group hover:bg-white hover:shadow-xl">
                                            <div className="flex items-center gap-5">
                                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-black text-slate-800 shadow-sm transition-colors group-hover:bg-slate-900 group-hover:text-white uppercase">{w.name?.[0]}</div>
                                                <div>
                                                    <div className="font-black flex items-center gap-3 uppercase text-sm">
                                                        {w.name}
                                                        {sameCity && <span className="bg-green-100 text-green-700 text-[8px] px-2 py-0.5 rounded-full uppercase font-black tracking-widest">Local Match</span>}
                                                    </div>
                                                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{w.serviceType} • {w.experience}Yrs Exp</div>
                                                </div>
                                            </div>
                                            <button onClick={() => assignWorker(selectedRequest.id, w.id)} className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg">Assign specialist</button>
                                        </div>
                                    )
                                })}
                                {workers.filter(w => w.isAvailable && w.isVerified).length === 0 && (
                                    <div className="py-20 text-center bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                                        <p className="text-slate-400 font-black uppercase tracking-widest opacity-50">No verified specialists available.</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default AdminDashboard
