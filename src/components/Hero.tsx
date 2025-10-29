import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

interface HeroProps {
  onOpenLogin: () => void;
}

export default function Hero({ onOpenLogin }: HeroProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            animate={{ 
              scale: [1, 1.02, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Zap className="w-16 h-16 text-blue-400" />
            <h1 className="text-7xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
              Electrify
            </h1>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl text-slate-300 mb-12"
        >
          AI-Powered Tool for Smart Energy Consumption
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg text-slate-400 max-w-3xl mx-auto"
        >
          Develop an AI-powered system that analyzes electricity consumption patterns within a campus or residential area to predict future usage and suggest optimal energy-saving actions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenLogin}
            className="px-10 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg text-white hover:from-blue-600 hover:to-cyan-600 transition-all"
          >
            Go to Dashboard
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
