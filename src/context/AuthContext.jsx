import { createContext, useContext, useState, useEffect } from 'react'
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from 'firebase/auth'
import { auth, db } from '../services/firebase'
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within an AuthProvider')
    return context
}

const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || 'danish786.aps@gmail.com,asdtccs@gmail.com')
    .split(',')
    .map(e => e.trim().toLowerCase())

export function isAdminEmail(email) {
    if (!email) return false
    return ADMIN_EMAILS.includes(email.toLowerCase())
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [userData, setUserData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setLoading(true)
            if (firebaseUser) {
                setUser(firebaseUser)
                try {
                    const userDocRef = doc(db, 'users', firebaseUser.uid)
                    const userDoc = await getDoc(userDocRef)
                    
                    if (userDoc.exists()) {
                        const data = userDoc.data()
                        // Ensure admin status is synced with .env
                        if (isAdminEmail(firebaseUser.email) && data.role !== 'admin') {
                            await updateDoc(userDocRef, { role: 'admin' })
                            setUserData({ ...data, role: 'admin' })
                        } else {
                            setUserData(data)
                        }
                    } else {
                        // Handle case where user exists in Auth but not in Firestore (e.g. interrupted signup)
                        const role = isAdminEmail(firebaseUser.email) ? 'admin' : 'customer'
                        const newData = {
                            name: firebaseUser.displayName || 'User',
                            email: firebaseUser.email,
                            role,
                            createdAt: serverTimestamp(),
                            updatedAt: serverTimestamp(),
                        }
                        await setDoc(userDocRef, newData)
                        setUserData(newData)
                    }
                } catch (err) {
                    console.error('Error fetching user data:', err)
                    toast.error('Failed to load user profile')
                }
            } else {
                setUser(null)
                setUserData(null)
            }
            setLoading(false)
        })
        return unsubscribe
    }, [])

    const signup = async (email, password, name, role = 'customer', extraData = {}) => {
        try {
            const assignedRole = isAdminEmail(email) ? 'admin' : role
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            await updateProfile(userCredential.user, { displayName: name })
            
            const uData = {
                uid: userCredential.user.uid,
                name,
                email,
                role: assignedRole,
                phone: extraData.phone || '',
                address: extraData.address || '',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
                // Role specific fields
                ...(assignedRole === 'worker' ? {
                    serviceType: extraData.serviceType || '',
                    experience: extraData.experience || '',
                    skills: extraData.skills || [],
                    bio: extraData.bio || '',
                    availability: {},
                    workingHours: { start: '09:00', end: '18:00' },
                    rating: 0,
                    totalJobs: 0,
                    isVerified: false,
                    isAvailable: true,
                    profileComplete: false,
                } : {}),
            }
            
            await setDoc(doc(db, 'users', userCredential.user.uid), uData)
            toast.success('Account created successfully!')
            return { user: userCredential.user, role: assignedRole }
        } catch (error) {
            toast.error(error.message)
            throw error
        }
    }

    const login = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid))
            const userData = userDoc.data()
            toast.success('Welcome back!')
            return { user: userCredential.user, role: userData?.role }
        } catch (error) {
            toast.error(error.message)
            throw error
        }
    }

    const logout = async () => {
        try {
            await signOut(auth)
            toast.success('See you soon!')
        } catch (error) {
            toast.error('Logout failed')
            throw error
        }
    }

    const updateUserData = async (updates) => {
        if (!user) return
        try {
            await updateDoc(doc(db, 'users', user.uid), {
                ...updates,
                updatedAt: serverTimestamp()
            })
            setUserData(prev => ({ ...prev, ...updates }))
            toast.success('Profile updated!')
        } catch (error) {
            toast.error('Failed to update profile')
            throw error
        }
    }

    const value = {
        user,
        userData,
        loading,
        signup,
        login,
        logout,
        updateUserData,
        isAdmin: userData?.role === 'admin',
        isWorker: userData?.role === 'worker',
        isCustomer: userData?.role === 'customer',
        role: userData?.role || null,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
