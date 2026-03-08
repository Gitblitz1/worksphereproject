// Categories with their typical skills and rates
const categories = {
    'Web Development': {
        skills: ['React', 'Node.js', 'Python', 'PHP', 'Vue.js', 'Angular', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'],
        rates: { min: 30000, max: 200000 },
        durations: ['2-4 weeks', '1-2 months', '3-6 months', 'Ongoing'],
        images: [
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
            'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400',
            'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400'
        ]
    },
    'Mobile Development': {
        skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Kotlin', 'Swift', 'Firebase', 'REST APIs'],
        rates: { min: 40000, max: 250000 },
        durations: ['2-3 months', '4-6 months', 'Ongoing'],
        images: [
            'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
            'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400',
            'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=400'
        ]
    },
    'Graphic Design': {
        skills: ['Adobe Photoshop', 'Illustrator', 'Figma', 'Canva', 'Branding', 'Logo Design', 'UI/UX'],
        rates: { min: 5000, max: 80000 },
        durations: ['3-5 days', '1-2 weeks', '3-4 weeks'],
        images: [
            'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
            'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
            'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400'
        ]
    },
    'Content Writing': {
        skills: ['SEO Writing', 'Blog Posts', 'Copywriting', 'Technical Writing', 'Creative Writing', 'Editing'],
        rates: { min: 5000, max: 50000 },
        durations: ['1-2 weeks', '3-4 weeks', 'Monthly'],
        images: [
            'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400',
            'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400',
            'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400'
        ]
    },
    'Digital Marketing': {
        skills: ['SEO', 'Social Media Marketing', 'Google Ads', 'Email Marketing', 'Analytics', 'Content Strategy'],
        rates: { min: 15000, max: 100000 },
        durations: ['1 month', '3 months', '6 months', 'Ongoing'],
        images: [
            'https://images.unsplash.com/photo-1557838923-2985c318be48?w=400',
            'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400'
        ]
    },
    'Video & Animation': {
        skills: ['Premiere Pro', 'After Effects', 'Final Cut Pro', '3D Animation', 'Motion Graphics', 'Video Editing'],
        rates: { min: 20000, max: 150000 },
        durations: ['1-2 weeks', '3-4 weeks', '2-3 months'],
        images: [
            'https://images.unsplash.com/photo-1574717024453-354056afd2b8?w=400',
            'https://images.unsplash.com/photo-1536240474400-95dda128703b?w=400',
            'https://images.unsplash.com/photo-1492618195919-1d03f27e01a9?w=400'
        ]
    },
    'Photography': {
        skills: ['Portrait Photography', 'Product Photography', 'Event Photography', 'Photo Editing', 'Lightroom'],
        rates: { min: 10000, max: 60000 },
        durations: ['1-2 days', '3-5 days', '1 week'],
        images: [
            'https://images.unsplash.com/photo-1554048612-b76aec5a23eb?w=400',
            'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400',
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400'
        ]
    },
    'Translation': {
        skills: ['English to Hindi', 'English to Tamil', 'English to Telugu', 'Document Translation', 'Localization'],
        rates: { min: 5000, max: 30000 },
        durations: ['3-5 days', '1 week', '2 weeks'],
        images: [
            'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400',
            'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
            'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400'
        ]
    },
    'Voice Over': {
        skills: ['Hindi Voice', 'English Voice', 'Commercial Voice', 'Narration', 'Dubbing'],
        rates: { min: 5000, max: 25000 },
        durations: ['1-2 days', '3-4 days', '1 week'],
        images: [
            'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400',
            'https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=400',
            'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400'
        ]
    },
    'Data Entry': {
        skills: ['MS Excel', 'Data Processing', 'Typing', 'Data Cleaning', 'Document Management'],
        rates: { min: 3000, max: 20000 },
        durations: ['1-2 weeks', '3-4 weeks', 'Monthly'],
        images: [
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
            'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400'
        ]
    }
}

// Indian company names
const companies = [
    'TechStart India', 'Innovation Labs', 'BuildWell Constructions', 'Design Studio Mumbai',
    'Builder Vlogs', 'ServiceNow India', 'Luxury Homes', 'BuildCorp', 'Global Builders',
    'Portfolio Plus', 'New Heights Realty', 'Pipe Masters', 'BuildRight', 'InvestPro',
    'SkyView Media', 'Digital Mumbai', 'Creative Cuts', 'Content Kings', 'Social Spark',
    'WebWizards', 'App Masters', 'Design Hub', 'Write Right', 'Market Pro'
]

// Client names
const clients = [
    'Rajesh Sharma', 'Priya Patel', 'Amit Kumar', 'Neha Singh', 'Vikram Mehta',
    'Anita Desai', 'Suresh Reddy', 'Deepa Nair', 'Rahul Verma', 'Pooja Malhotra',
    'Sanjay Gupta', 'Kavita Krishnan', 'Arjun Nair', 'Meera Rajan', 'Rohan Joshi'
]

// Gig titles by category
const gigTitles = {
    'Web Development': [
        'Build E-commerce Website with Payment Integration',
        'Develop Custom WordPress Theme',
        'Create React.js Dashboard for Analytics',
        'Full Stack Website for Real Estate Portal',
        'API Development for Mobile App',
        'Website Performance Optimization',
        'Custom CRM Development',
        'School Management System Development'
    ],
    'Mobile Development': [
        'React Native App for Food Delivery',
        'Flutter App for Fitness Tracking',
        'iOS App for Hotel Booking',
        'Android App for Local Services',
        'Cross-platform App for E-learning',
        'Mobile Game Development'
    ],
    'Graphic Design': [
        'Complete Brand Identity Design',
        'Logo Design for Tech Startup',
        'Social Media Post Designs',
        'Business Card & Stationery Design',
        'Product Packaging Design',
        'Brochure and Catalog Design',
        'UI/UX Design for Mobile App'
    ],
    'Content Writing': [
        'SEO Blog Posts for Construction Company',
        'Website Content for Real Estate',
        'Product Descriptions for E-commerce',
        'Technical Documentation',
        'Press Release Writing',
        'Newsletter Content Creation',
        'Case Study Writing'
    ],
    'Digital Marketing': [
        'Complete SEO Audit and Optimization',
        'Social Media Marketing Campaign',
        'Google Ads Campaign Management',
        'Email Marketing Automation',
        'Influencer Marketing Campaign',
        'Content Marketing Strategy',
        'Analytics and Reporting Setup'
    ],
    'Video & Animation': [
        'YouTube Video Editing',
        'Corporate Video Production',
        '2D Animation Explainer Video',
        'Product Demo Video',
        'Wedding Video Editing',
        'Social Media Reels Editing',
        'Motion Graphics for Ads'
    ],
    'Photography': [
        'Product Photography for E-commerce',
        'Real Estate Property Photography',
        'Event Photography Coverage',
        'Portrait Photography Session',
        'Food Photography for Restaurant',
        'Architectural Photography'
    ],
    'Translation': [
        'Document Translation English to Hindi',
        'Website Localization to Tamil',
        'Technical Manual Translation',
        'Legal Document Translation',
        'Marketing Content Translation',
        'Subtitle Translation for Videos'
    ],
    'Voice Over': [
        'Commercial Voice Over (Hindi)',
        'IVR Voice Recording',
        'YouTube Video Narration',
        'E-learning Module Voice Over',
        'Radio Ad Voice Over',
        'Audiobook Recording'
    ],
    'Data Entry': [
        'Excel Data Processing',
        'Data Entry for E-commerce Products',
        'Document Digitization',
        'CRM Data Cleaning',
        'Survey Data Entry',
        'Inventory Management Data'
    ]
}

// Generate gigs data
export const gigsData = []

// Generate 5-6 gigs per category
Object.keys(categories).forEach((category, catIndex) => {
    const categoryInfo = categories[category]
    const titles = gigTitles[category] || [`${category} Project`]

    // Generate 5 gigs per category (50+ total)
    for (let i = 0; i < 5; i++) {
        const id = catIndex * 5 + i + 1
        const title = titles[i % titles.length]
        const budget = Math.floor(
            categoryInfo.rates.min + Math.random() * (categoryInfo.rates.max - categoryInfo.rates.min)
        )
        const roundedBudget = Math.round(budget / 1000) * 1000

        // Generate 3-5 random skills
        const numSkills = Math.floor(Math.random() * 3) + 3
        const shuffledSkills = [...categoryInfo.skills].sort(() => 0.5 - Math.random())
        const skills = shuffledSkills.slice(0, numSkills)

        const duration = categoryInfo.durations[Math.floor(Math.random() * categoryInfo.durations.length)]
        const image = categoryInfo.images[Math.floor(Math.random() * categoryInfo.images.length)]
        const client = companies[Math.floor(Math.random() * companies.length)]
        const level = ['Beginner', 'Intermediate', 'Expert'][Math.floor(Math.random() * 3)]

        // Create description based on title
        const descriptions = {
            'Web Development': `Looking for an experienced developer to ${title.toLowerCase()}. Must have strong skills in ${skills.slice(0, 2).join(' and ')}.`,
            'Mobile Development': `Need a skilled mobile developer to ${title.toLowerCase()}. Experience with ${skills.slice(0, 2).join(' and ')} required.`,
            'Graphic Design': `Creative designer needed for ${title.toLowerCase()}. Must be proficient in ${skills.slice(0, 2).join(' and ')}.`,
            'Content Writing': `Seeking a talented writer for ${title.toLowerCase()}. Should have experience in ${skills.slice(0, 2).join(' and ')}.`,
            'Digital Marketing': `Looking for a marketing expert to ${title.toLowerCase()}. Skills needed: ${skills.slice(0, 3).join(', ')}.`,
            'Video & Animation': `Creative video professional needed for ${title.toLowerCase()}. Experience with ${skills.slice(0, 2).join(' and ')} required.`,
            'Photography': `Professional photographer needed for ${title.toLowerCase()}. Must have ${skills.slice(0, 2).join(' and ')} skills.`,
            'Translation': `Translator needed for ${title.toLowerCase()}. Must be fluent in ${skills.slice(0, 2).join(' and ')}.`,
            'Voice Over': `Voice artist needed for ${title.toLowerCase()}. Clear diction and professional studio required.`,
            'Data Entry': `Data entry specialist needed for ${title.toLowerCase()}. Proficiency in ${skills.slice(0, 2).join(' and ')} required.`
        }

        const description = descriptions[category] || `${title}. Looking for a skilled professional with experience in ${skills.slice(0, 3).join(', ')}.`

        gigsData.push({
            id,
            title,
            description,
            budget: roundedBudget,
            category,
            skills,
            duration,
            image,
            client,
            level,
            proposals: Math.floor(Math.random() * 15) + 1, // 1-15 proposals
            rating: (4 + Math.random()).toFixed(1), // 4.0-5.0
            postedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        })
    }
})

// Sort by ID
gigsData.sort((a, b) => a.id - b.id)

// Export individual gig for easy access
export const getGigById = (id) => {
    return gigsData.find(gig => gig.id === parseInt(id))
}

// Get gigs by category
export const getGigsByCategory = (category) => {
    return gigsData.filter(gig => gig.category === category)
}

// Get featured gigs (highest rated)
export const getFeaturedGigs = (count = 6) => {
    return [...gigsData]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, count)
}

// Get latest gigs
export const getLatestGigs = (count = 6) => {
    return [...gigsData]
        .sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
        .slice(0, count)
}

// Search gigs
export const searchGigs = (query) => {
    const searchTerm = query.toLowerCase()
    return gigsData.filter(gig =>
        gig.title.toLowerCase().includes(searchTerm) ||
        gig.description.toLowerCase().includes(searchTerm) ||
        gig.category.toLowerCase().includes(searchTerm) ||
        gig.skills.some(skill => skill.toLowerCase().includes(searchTerm))
    )
}

// Filter gigs
export const filterGigs = (filters) => {
    return gigsData.filter(gig => {
        if (filters.category && filters.category !== 'all' && gig.category !== filters.category) {
            return false
        }
        if (filters.level && filters.level !== 'all' && gig.level !== filters.level) {
            return false
        }
        if (filters.minBudget && gig.budget < filters.minBudget) {
            return false
        }
        if (filters.maxBudget && gig.budget > filters.maxBudget) {
            return false
        }
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase()
            return gig.title.toLowerCase().includes(searchTerm) ||
                gig.description.toLowerCase().includes(searchTerm) ||
                gig.skills.some(skill => skill.toLowerCase().includes(searchTerm))
        }
        return true
    })
}

// Get unique categories
export const getCategories = () => {
    return [...new Set(gigsData.map(gig => gig.category))]
}

// Get unique levels
export const getLevels = () => {
    return [...new Set(gigsData.map(gig => gig.level))]
}

// Get budget range
export const getBudgetRange = () => {
    const budgets = gigsData.map(gig => gig.budget)
    return {
        min: Math.min(...budgets),
        max: Math.max(...budgets)
    }
}

// Statistics
export const getGigStats = () => {
    return {
        total: gigsData.length,
        categories: getCategories().length,
        averageBudget: Math.round(gigsData.reduce((sum, gig) => sum + gig.budget, 0) / gigsData.length),
        totalProposals: gigsData.reduce((sum, gig) => sum + gig.proposals, 0)
    }
}