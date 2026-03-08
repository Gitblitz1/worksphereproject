import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageCircle, FiX, FiSend, FiMinimize2, FiMoreVertical } from 'react-icons/fi'

const SYSTEM_PROMPT = `You are WorkSphere Assistant, a premium AI support agent for WorkSphere.
Your goal is to provide elite assistance to customers and service professionals.

Key Platform Knowledge:
- WorkSphere connects elite service pros (Electricians, Plumbers, etc.) with customers.
- Customers book via a multi-step form.
- Multi-step Worker Onboarding ensures quality.
- Admin Panel manages assignments and verification.
- Two Admins: danish786.aps@gmail.com, asdtccs@gmail.com

Style: Concise, professional, yet warm. Use Emojis occasionally.
Current Year: 2026.`

const QUICK_REPLIES = [
    'How do I book a pro?',
    'Register as a worker',
    'Assignment process',
    'Pricing & Rates'
]

async function callAI(messages) {
    const KEY = import.meta.env.VITE_OPENROUTER_API_KEY
    if (!KEY || KEY === 'your_openrouter_api_key_here') return getRuleBasedResponse(messages[messages.length - 1]?.content)

    try {
        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${KEY}`,
                'HTTP-Referer': window.location.origin,
                'X-Title': 'WorkSphere Premium AI'
            },
            body: JSON.stringify({
                model: 'openai/gpt-3.5-turbo',
                messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
                max_tokens: 300
            })
        })
        if (res.ok) {
            const data = await res.json()
            return data.choices?.[0]?.message?.content
        }
    } catch (e) { return getRuleBasedResponse(messages[messages.length - 1]?.content) }
    return getRuleBasedResponse(messages[messages.length - 1]?.content)
}

function getRuleBasedResponse(input) {
    const msg = input.toLowerCase()
    if (msg.includes('book')) return "To book an elite professional: 1. Login to your Customer Dashboard. 2. Click 'Book New Service'. 3. Complete the multi-step request form. Our admin will match you with a verified pro instantly!"
    if (msg.includes('worker') || msg.includes('register')) return "Join our elite workforce! 1. Sign up as a 'Worker'. 2. Complete the step-by-step professional profile. 3. Set your availability. 4. Wait for admin verification to start receiving high-value jobs!"
    return "I'm the WorkSphere AI. I can help you with bookings, registrations, or platform navigation. What's on your mind?"
}

function Chatbot() {
    const [open, setOpen] = useState(false)
    const [messages, setMessages] = useState([
        { role: 'assistant', content: "Welcome to WorkSphere. How can I assist you in finding or providing elite services today? ✨" }
    ])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const sendMessage = async (text) => {
        const msg = text || input.trim()
        if (!msg || loading) return
        setInput('')
        const updated = [...messages, { role: 'user', content: msg }]
        setMessages(updated)
        setLoading(true)
        const reply = await callAI(updated.slice(-10))
        setMessages(prev => [...prev, { role: 'assistant', content: reply || "I'm momentarily unavailable. Please ask again!" }])
        setLoading(false)
    }

    return (
        <div className="fixed bottom-8 right-8 z-[9999]">
            <motion.button
                onClick={() => setOpen(!open)}
                className={`w-16 h-16 rounded-[2rem] shadow-2xl flex items-center justify-center transition-all ${open ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
            >
                {open ? <FiX size={28} /> : <FiMessageCircle size={28} />}
                {!open && <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 border-4 border-slate-50 rounded-full animate-pulse" />}
            </motion.button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.8, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 40, scale: 0.8, filter: 'blur(10px)' }}
                        className="absolute bottom-20 right-0 w-[400px] h-[600px] bg-white/90 backdrop-blur-xl rounded-[3rem] shadow-2xl border border-white/20 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-8 bg-slate-900 text-white flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg">🤖</div>
                                <div>
                                    <div className="font-black text-lg tracking-tight">WorkSphere AI</div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Premium Assistant</span>
                                    </div>
                                </div>
                            </div>
                            <FiMoreVertical className="text-slate-500 cursor-pointer" />
                        </div>

                        {/* Chat area */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] p-5 rounded-[2rem] text-sm font-medium leading-relaxed shadow-sm ${
                                        m.role === 'user' 
                                            ? 'bg-blue-600 text-white rounded-tr-none' 
                                            : 'bg-slate-100 text-slate-800 rounded-tl-none'
                                    }`}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex gap-2 p-5 bg-slate-50 rounded-3xl w-20 justify-center">
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            )}
                            <div ref={bottomRef} />
                        </div>

                        {/* Quick Actions */}
                        <div className="px-8 pb-4 flex flex-wrap gap-2">
                            {QUICK_REPLIES.map(q => (
                                <button key={q} onClick={() => sendMessage(q)} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all">
                                    {q}
                                </button>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-slate-50">
                            <div className="relative">
                                <input 
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && sendMessage()}
                                    placeholder="Type your message..." 
                                    className="w-full pl-6 pr-16 py-5 bg-slate-50 rounded-3xl border border-transparent focus:border-blue-500 outline-none transition-all text-sm font-bold"
                                />
                                <button onClick={() => sendMessage()} className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg">
                                    <FiSend size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default Chatbot
