import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where, orderBy, limit } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)
const storage = getStorage(app)

// Users Collection
export const usersCollection = collection(db, 'users')

export const createUser = async (userData) => {
    try {
        const docRef = await addDoc(usersCollection, {
            ...userData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })
        return { id: docRef.id, ...userData }
    } catch (error) {
        console.error('Error creating user:', error)
        throw error
    }
}

export const getUser = async (userId) => {
    try {
        const userDoc = await getDoc(doc(db, 'users', userId))
        if (userDoc.exists()) {
            return { id: userDoc.id, ...userDoc.data() }
        }
        return null
    } catch (error) {
        console.error('Error getting user:', error)
        throw error
    }
}

export const updateUser = async (userId, userData) => {
    try {
        const userRef = doc(db, 'users', userId)
        await updateDoc(userRef, {
            ...userData,
            updatedAt: new Date().toISOString()
        })
        return true
    } catch (error) {
        console.error('Error updating user:', error)
        throw error
    }
}

// Services Collection
export const servicesCollection = collection(db, 'services')

export const getServices = async (filters = {}) => {
    try {
        let q = query(servicesCollection)

        if (filters.category) {
            q = query(q, where('category', '==', filters.category))
        }

        if (filters.location) {
            q = query(q, where('location', '==', filters.location))
        }

        if (filters.sortBy) {
            q = query(q, orderBy(filters.sortBy, 'desc'))
        }

        if (filters.limit) {
            q = query(q, limit(filters.limit))
        }

        const snapshot = await getDocs(q)
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
        console.error('Error getting services:', error)
        throw error
    }
}

export const createService = async (serviceData) => {
    try {
        const docRef = await addDoc(servicesCollection, {
            ...serviceData,
            rating: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })
        return { id: docRef.id, ...serviceData }
    } catch (error) {
        console.error('Error creating service:', error)
        throw error
    }
}

// Jobs Collection
export const jobsCollection = collection(db, 'jobs')

export const getJobs = async (filters = {}) => {
    try {
        let q = query(jobsCollection)

        if (filters.category) {
            q = query(q, where('category', '==', filters.category))
        }

        if (filters.location) {
            q = query(q, where('location', '==', filters.location))
        }

        if (filters.type) {
            q = query(q, where('type', '==', filters.type))
        }

        if (filters.sortBy) {
            q = query(q, orderBy(filters.sortBy, 'desc'))
        }

        if (filters.limit) {
            q = query(q, limit(filters.limit))
        }

        const snapshot = await getDocs(q)
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
        console.error('Error getting jobs:', error)
        throw error
    }
}

export const createJob = async (jobData) => {
    try {
        const docRef = await addDoc(jobsCollection, {
            ...jobData,
            applications: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })
        return { id: docRef.id, ...jobData }
    } catch (error) {
        console.error('Error creating job:', error)
        throw error
    }
}

// Gigs Collection
export const gigsCollection = collection(db, 'gigs')

export const getGigs = async (filters = {}) => {
    try {
        let q = query(gigsCollection)

        if (filters.category) {
            q = query(q, where('category', '==', filters.category))
        }

        if (filters.level) {
            q = query(q, where('level', '==', filters.level))
        }

        if (filters.sortBy) {
            q = query(q, orderBy(filters.sortBy, 'desc'))
        }

        if (filters.limit) {
            q = query(q, limit(filters.limit))
        }

        const snapshot = await getDocs(q)
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
        console.error('Error getting gigs:', error)
        throw error
    }
}

export const createGig = async (gigData) => {
    try {
        const docRef = await addDoc(gigsCollection, {
            ...gigData,
            proposals: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })
        return { id: docRef.id, ...gigData }
    } catch (error) {
        console.error('Error creating gig:', error)
        throw error
    }
}

// Applications Collection
export const applicationsCollection = collection(db, 'applications')

export const createApplication = async (applicationData) => {
    try {
        const docRef = await addDoc(applicationsCollection, {
            ...applicationData,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        })
        return { id: docRef.id, ...applicationData }
    } catch (error) {
        console.error('Error creating application:', error)
        throw error
    }
}

// Saved Items Collection
export const savedItemsCollection = collection(db, 'savedItems')

export const saveItem = async (userId, itemType, itemId) => {
    try {
        const docRef = await addDoc(savedItemsCollection, {
            userId,
            itemType,
            itemId,
            savedAt: new Date().toISOString()
        })
        return { id: docRef.id }
    } catch (error) {
        console.error('Error saving item:', error)
        throw error
    }
}

export const getSavedItems = async (userId) => {
    try {
        const q = query(savedItemsCollection, where('userId', '==', userId))
        const snapshot = await getDocs(q)
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
        console.error('Error getting saved items:', error)
        throw error
    }
}

export const removeSavedItem = async (savedItemId) => {
    try {
        await deleteDoc(doc(db, 'savedItems', savedItemId))
        return true
    } catch (error) {
        console.error('Error removing saved item:', error)
        throw error
    }
}

// Reviews Collection
export const reviewsCollection = collection(db, 'reviews')

export const createReview = async (reviewData) => {
    try {
        const docRef = await addDoc(reviewsCollection, {
            ...reviewData,
            createdAt: new Date().toISOString()
        })
        return { id: docRef.id, ...reviewData }
    } catch (error) {
        console.error('Error creating review:', error)
        throw error
    }
}

export const getReviews = async (providerId) => {
    try {
        const q = query(reviewsCollection, where('providerId', '==', providerId), orderBy('createdAt', 'desc'))
        const snapshot = await getDocs(q)
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    } catch (error) {
        console.error('Error getting reviews:', error)
        throw error
    }
}

export { app, auth, db, storage }