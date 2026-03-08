import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Chatbot from '../components/Chatbot'
import { useAuth } from '../context/AuthContext'

// Pages that get their own full-screen layout (no footer)
const FULL_SCREEN_PATHS = ['/admin', '/worker', '/dashboard', '/request-service']

function MainLayout() {
    const location = useLocation()
    const { isAdmin, isWorker } = useAuth()
    const isFullScreen = FULL_SCREEN_PATHS.some(p => location.pathname.startsWith(p))
    // Only show chatbot to customers (not admin/worker dashboards)
    const showChatbot = !isFullScreen || (!isAdmin && !isWorker)

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            {!isFullScreen && <Footer />}
            {showChatbot && <Chatbot />}
        </div>
    )
}

export default MainLayout
