import { motion } from 'framer-motion'

function Loader() {
    return (
        <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center">
            <div className="text-center">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="w-20 h-20 border-4 border-primary-600 border-t-transparent rounded-full mb-4"
                />
                <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl font-bold text-gray-900 dark:text-white"
                >
                    WorkSphere
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-gray-600 dark:text-gray-400"
                >
                    Loading amazing things for you...
                </motion.p>
            </div>
        </div>
    )
}

export default Loader