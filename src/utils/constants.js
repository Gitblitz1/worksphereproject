// App constants
export const APP_NAME = 'WorkSphere'
export const APP_VERSION = '1.0.0'
export const APP_DESCRIPTION = 'Your Gateway to Professional Services & Jobs'

// API endpoints
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.worksphere.com'

// Pagination
export const ITEMS_PER_PAGE = 12
export const MAX_PAGE_SIZE = 50

// Date formats
export const DATE_FORMAT = 'DD MMM YYYY'
export const TIME_FORMAT = 'HH:mm'
export const DATETIME_FORMAT = 'DD MMM YYYY, HH:mm'

// Currency
export const CURRENCY = 'INR'
export const CURRENCY_SYMBOL = '₹'

// Categories
export const SERVICE_CATEGORIES = [
    'Electrician',
    'Plumber',
    'Carpenter',
    'Mason',
    'Painter',
    'AC Repair',
    'CCTV',
    'Shifting',
    'Cleaning',
    'Gardening',
    'Pest Control',
    'Smart Home',
    'Roofing',
    'Flooring',
    'Glass Work',
    'Furniture',
    'Appliance',
    'Car Wash',
    'Pool Care',
    'Solar'
]

export const JOB_CATEGORIES = [
    'Development',
    'Construction',
    'Plumbing',
    'Electrical',
    'Carpentry',
    'Masonry',
    'HVAC',
    'Security',
    'Painting',
    'Landscaping',
    'Design',
    'Marketing',
    'Writing',
    'Management'
]

export const GIG_CATEGORIES = [
    'Web Development',
    'Mobile Development',
    'Graphic Design',
    'Content Writing',
    'Digital Marketing',
    'Video Editing',
    'Photography',
    'Translation',
    'Voice Over',
    '3D Design',
    'Social Media',
    'SEO',
    'Data Entry',
    'Virtual Assistant'
]

// Job types
export const JOB_TYPES = [
    'Full-time',
    'Part-time',
    'Contract',
    'Remote',
    'Internship',
    'Freelance'
]

// Experience levels
export const EXPERIENCE_LEVELS = [
    'Beginner',
    'Intermediate',
    'Expert',
    'Entry Level',
    'Mid Level',
    'Senior Level'
]

// Rating thresholds
export const RATING = {
    EXCELLENT: 4.5,
    GOOD: 4.0,
    AVERAGE: 3.5,
    POOR: 2.5
}

// Price ranges
export const PRICE_RANGES = {
    SERVICES: {
        min: 0,
        max: 2000,
        step: 100
    },
    JOBS: {
        min: 0,
        max: 200000,
        step: 10000
    },
    GIGS: {
        min: 0,
        max: 200000,
        step: 5000
    }
}

// Sort options
export const SORT_OPTIONS = {
    SERVICES: [
        { value: 'rating', label: 'Top Rated' },
        { value: 'price-low', label: 'Price: Low to High' },
        { value: 'price-high', label: 'Price: High to Low' }
    ],
    JOBS: [
        { value: 'date', label: 'Latest' },
        { value: 'salary-low', label: 'Salary: Low to High' },
        { value: 'salary-high', label: 'Salary: High to Low' }
    ],
    GIGS: [
        { value: 'budget-high', label: 'Budget: High to Low' },
        { value: 'budget-low', label: 'Budget: Low to High' },
        { value: 'duration', label: 'Duration' }
    ]
}

// Toast messages
export const TOAST_MESSAGES = {
    SAVED: 'Added to saved items',
    REMOVED: 'Removed from saved items',
    APPLIED: 'Application submitted successfully',
    LOGIN_SUCCESS: 'Logged in successfully',
    LOGOUT_SUCCESS: 'Logged out successfully',
    SIGNUP_SUCCESS: 'Account created successfully',
    PROFILE_UPDATED: 'Profile updated successfully',
    ERROR: 'Something went wrong. Please try again.'
}

// Error messages
export const ERROR_MESSAGES = {
    NETWORK: 'Network error. Please check your connection.',
    AUTH: 'Authentication failed. Please try again.',
    VALIDATION: 'Please check your input and try again.',
    NOT_FOUND: 'The requested resource was not found.',
    SERVER: 'Server error. Please try again later.'
}

// Local storage keys
export const STORAGE_KEYS = {
    THEME: 'worksphere_theme',
    AUTH: 'worksphere_auth',
    SAVED_ITEMS: 'worksphere_saved',
    RECENT_SEARCHES: 'worksphere_recent_searches',
    USER_PREFERENCES: 'worksphere_preferences'
}

// Animation durations
export const ANIMATION = {
    DURATION: 0.3,
    STAGGER: 0.1,
    DELAY: 0.2
}

// Breakpoints
export const BREAKPOINTS = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536
}

// Social media links
export const SOCIAL_LINKS = {
    facebook: 'https://facebook.com/worksphere',
    twitter: 'https://twitter.com/worksphere',
    linkedin: 'https://linkedin.com/company/worksphere',
    instagram: 'https://instagram.com/worksphere',
    github: 'https://github.com/worksphere'
}

// Contact information
export const CONTACT = {
    email: 'support@worksphere.com',
    phone: '+91 98765 43210',
    address: 'Mumbai, India',
    supportHours: '24/7'
}