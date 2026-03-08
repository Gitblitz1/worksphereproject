import { db } from './firebase'
import { collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc, query, where, orderBy, limit } from 'firebase/firestore'

// Generic API functions
export const api = {
    // Get all documents from a collection
    getAll: async (collectionName) => {
        try {
            const snapshot = await getDocs(collection(db, collectionName))
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        } catch (error) {
            console.error(`Error getting ${collectionName}:`, error)
            throw error
        }
    },

    // Get a single document by ID
    getById: async (collectionName, id) => {
        try {
            const docRef = doc(db, collectionName, id)
            const docSnap = await getDoc(docRef)
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() }
            }
            return null
        } catch (error) {
            console.error(`Error getting ${collectionName} by ID:`, error)
            throw error
        }
    },

    // Create a new document
    create: async (collectionName, data) => {
        try {
            const docRef = await addDoc(collection(db, collectionName), {
                ...data,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            })
            return { id: docRef.id, ...data }
        } catch (error) {
            console.error(`Error creating ${collectionName}:`, error)
            throw error
        }
    },

    // Update a document
    update: async (collectionName, id, data) => {
        try {
            const docRef = doc(db, collectionName, id)
            await updateDoc(docRef, {
                ...data,
                updatedAt: new Date().toISOString()
            })
            return { id, ...data }
        } catch (error) {
            console.error(`Error updating ${collectionName}:`, error)
            throw error
        }
    },

    // Delete a document
    delete: async (collectionName, id) => {
        try {
            await deleteDoc(doc(db, collectionName, id))
            return true
        } catch (error) {
            console.error(`Error deleting ${collectionName}:`, error)
            throw error
        }
    },

    // Query documents with filters
    query: async (collectionName, filters = [], sortBy = null, limitCount = null) => {
        try {
            let q = collection(db, collectionName)

            // Apply filters
            filters.forEach(filter => {
                q = query(q, where(filter.field, filter.operator, filter.value))
            })

            // Apply sorting
            if (sortBy) {
                q = query(q, orderBy(sortBy.field, sortBy.direction))
            }

            // Apply limit
            if (limitCount) {
                q = query(q, limit(limitCount))
            }

            const snapshot = await getDocs(q)
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        } catch (error) {
            console.error(`Error querying ${collectionName}:`, error)
            throw error
        }
    }
}