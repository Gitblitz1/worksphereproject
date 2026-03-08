// Format currency in Indian Rupees
export const formatIndianRupee = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount)
}

// Format date in Indian format
export const formatIndianDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}

// Truncate text with ellipsis
export const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text
    return text.substr(0, maxLength) + '...'
}

// Generate random ID
export const generateId = () => {
    return Math.random().toString(36).substr(2, 9)
}

// Validate email
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
}

// Validate Indian phone number
export const validateIndianPhone = (phone) => {
    const re = /^[6-9]\d{9}$/
    return re.test(phone.replace(/\s+/g, ''))
}

// Format phone number
export const formatIndianPhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '')
    const match = cleaned.match(/^(\d{5})(\d{5})$/)
    if (match) {
        return `${match[1]} ${match[2]}`
    }
    return phone
}

// Calculate average rating
export const calculateAverageRating = (ratings) => {
    if (ratings.length === 0) return 0
    const sum = ratings.reduce((a, b) => a + b, 0)
    return parseFloat((sum / ratings.length).toFixed(1))
}

// Debounce function for search inputs
export const debounce = (func, wait) => {
    let timeout
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout)
            func(...args)
        }
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
    }
}

// Group array by key
export const groupBy = (array, key) => {
    return array.reduce((result, currentValue) => {
        (result[currentValue[key]] = result[currentValue[key]] || []).push(currentValue)
        return result
    }, {})
}

// Filter unique values
export const uniqueValues = (array, key) => {
    return [...new Set(array.map(item => item[key]))]
}

// Sort by multiple fields
export const sortByMultiple = (array, fields) => {
    return [...array].sort((a, b) => {
        for (let field of fields) {
            if (a[field.key] < b[field.key]) return field.order === 'asc' ? -1 : 1
            if (a[field.key] > b[field.key]) return field.order === 'asc' ? 1 : -1
        }
        return 0
    })
}

// Get query params from URL
export const getQueryParams = () => {
    return new URLSearchParams(window.location.search)
}

// Set query params in URL
export const setQueryParams = (params) => {
    const url = new URL(window.location.href)
    Object.entries(params).forEach(([key, value]) => {
        if (value) {
            url.searchParams.set(key, value)
        } else {
            url.searchParams.delete(key)
        }
    })
    window.history.pushState({}, '', url)
}

// Local storage helpers
export const storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch (e) {
            console.error('Error saving to localStorage', e)
        }
    },
    get: (key) => {
        try {
            const item = localStorage.getItem(key)
            return item ? JSON.parse(item) : null
        } catch (e) {
            console.error('Error reading from localStorage', e)
            return null
        }
    },
    remove: (key) => {
        try {
            localStorage.removeItem(key)
        } catch (e) {
            console.error('Error removing from localStorage', e)
        }
    },
    clear: () => {
        try {
            localStorage.clear()
        } catch (e) {
            console.error('Error clearing localStorage', e)
        }
    }
}

// Session storage helpers
export const session = {
    set: (key, value) => {
        try {
            sessionStorage.setItem(key, JSON.stringify(value))
        } catch (e) {
            console.error('Error saving to sessionStorage', e)
        }
    },
    get: (key) => {
        try {
            const item = sessionStorage.getItem(key)
            return item ? JSON.parse(item) : null
        } catch (e) {
            console.error('Error reading from sessionStorage', e)
            return null
        }
    },
    remove: (key) => {
        try {
            sessionStorage.removeItem(key)
        } catch (e) {
            console.error('Error removing from sessionStorage', e)
        }
    },
    clear: () => {
        try {
            sessionStorage.clear()
        } catch (e) {
            console.error('Error clearing sessionStorage', e)
        }
    }
}

// Copy to clipboard
export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text)
        return true
    } catch (err) {
        console.error('Failed to copy text: ', err)
        return false
    }
}

// Download file
export const downloadFile = (content, fileName, contentType) => {
    const blob = new Blob([content], { type: contentType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
}

// Scroll to top
export const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}

// Detect mobile device
export const isMobile = () => {
    return window.innerWidth <= 768
}

// Detect dark mode preference
export const prefersDarkMode = () => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
}