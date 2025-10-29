import { motion } from 'motion/react';
import { Database, Brain, BarChart3, Palette, Code2, Activity } from 'lucide-react';

const techItems = [
  {
    icon: Brain,
    title: 'AI/ML Model',
    description: 'Built using Pandas and NumPy for time-series regression and predictive analysis',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Database,
    title: 'Data Sources',
    description: 'Real-time energy consumption data from campus IoT sensors and smart meters',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics Engine',
    description: 'Advanced anomaly detection and pattern recognition for usage spikes',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Designed in Figma with focus on data visualization and user experience',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Code2,
    title: 'Tech Stack',
    description: 'React, TypeScript, Tailwind CSS, and Recharts for responsive dashboard',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Activity,
    title: 'Real-time Monitoring',
    description: 'Live tracking with daily, weekly, and monthly energy trend visualizations',
    color: 'from-pink-500 to-purple-500',
  },
];

export default function TechStack() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
            Technology & Implementation
          </h2>
          <p className="text-slate-400 text-lg">
            Cutting-edge technologies powering intelligent energy management
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className="h-full p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-slate-700 transition-all">
                <motion.div
                  className={`w-12 h-12 mb-4 rounded-lg bg-gradient-to-br ${item.color} p-2.5 flex items-center justify-center`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="w-full h-full text-white" />
                </motion.div>
                <h3 className="text-xl text-slate-200 mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
