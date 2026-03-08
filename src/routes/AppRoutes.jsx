import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import MainLayout from '../layouts/MainLayout'
import Loader from '../components/Loader'
import { useAuth } from '../context/AuthContext'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Contact = lazy(() => import('../pages/Contact'))
const Login = lazy(() => import('../pages/Login'))
const Signup = lazy(() => import('../pages/Signup'))

// Protected Pages
const CustomerDashboard = lazy(() => import('../pages/customer/CustomerDashboard'))
const ServiceBooking = lazy(() => import('../pages/customer/ServiceBooking'))
const Services = lazy(() => import('../pages/Services'))

const WorkerDashboard = lazy(() => import('../pages/worker/WorkerDashboard'))
const WorkerProfile = lazy(() => import('../pages/worker/WorkerProfile'))
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'))

const JobPortal = lazy(() => import('../pages/JobPortal'))
const Employers = lazy(() => import('../pages/Employers'))
const Gigs = lazy(() => import('../pages/Gigs'))
const Jobs = lazy(() => import('../pages/Jobs'))
const NotFound = lazy(() => import('../pages/NotFound'))

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, userData, loading } = useAuth()
    
    if (loading) return <Loader />
    if (!user) return <Navigate to="/login" replace />
    
    if (allowedRoles && userData && !allowedRoles.includes(userData.role)) {
        const redirect = userData.role === 'admin' ? '/admin' : userData.role === 'worker' ? '/worker' : '/dashboard'
        return <Navigate to={redirect} replace />
    }
    
    return children
}

function AppRoutes() {
    return (
        <Suspense fallback={<Loader />}>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    {/* Public Routes */}
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="login" element={<Login />} />
                    <Route path="signup" element={<Signup />} />
                    <Route path="services" element={<Services />} />
                    <Route path="employers" element={<Employers />} />
                    <Route path="gigs" element={<Gigs />} />
                    <Route path="jobs" element={<Jobs />} />

                    {/* Customer Routes */}
                    <Route path="dashboard" element={
                        <ProtectedRoute allowedRoles={['customer']}>
                            <CustomerDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="book-service" element={
                        <ProtectedRoute allowedRoles={['customer']}>
                            <ServiceBooking />
                        </ProtectedRoute>
                    } />

                    {/* Worker Routes */}
                    <Route path="worker" element={
                        <ProtectedRoute allowedRoles={['worker', 'admin']}>
                            <WorkerDashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="worker/profile" element={
                        <ProtectedRoute allowedRoles={['worker']}>
                            <WorkerProfile />
                        </ProtectedRoute>
                    } />

                    {/* Admin Routes */}
                    <Route path="admin" element={
                        <ProtectedRoute allowedRoles={['admin']}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    } />

                    {/* Job Portal (Available to Workers and Admins) */}
                    <Route path="jobs" element={
                        <ProtectedRoute allowedRoles={['worker', 'admin']}>
                            <JobPortal />
                        </ProtectedRoute>
                    } />

                    {/* Catch all redirect */}
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </Suspense>
    )
}

export default AppRoutes
