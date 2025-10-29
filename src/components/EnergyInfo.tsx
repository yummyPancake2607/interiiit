import { motion } from 'motion/react';
import { Lightbulb, TrendingDown, AlertTriangle, Target, Brain, Shield, BarChart3, Users } from 'lucide-react';

export default function EnergyInfo() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Why Save Energy Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <Lightbulb className="w-10 h-10 text-yellow-400" />
            <h2 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Why Save Electricity?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl"
            >
              <TrendingDown className="w-8 h-8 text-green-400 mb-4" />
              <h3 className="text-xl text-slate-200 mb-3">Environmental Impact</h3>
              <p className="text-slate-400">
                Reducing electricity consumption directly decreases carbon emissions and helps combat climate change. 
                Every kilowatt-hour saved means less fossil fuel burned and fewer greenhouse gases released into the atmosphere.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl"
            >
              <Target className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-xl text-slate-200 mb-3">Cost Efficiency</h3>
              <p className="text-slate-400">
                Smart energy management can reduce electricity bills by 20-30%. For a campus, this translates to 
                significant annual savings that can be reinvested in educational infrastructure and student facilities.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Why Track Consumption Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="w-10 h-10 text-cyan-400" />
            <h2 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Why Power Consumption Tracking?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden bg-gradient-to-br from-blue-900/30 to-blue-950/30 backdrop-blur-sm border border-blue-700/30 rounded-2xl p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-xl text-slate-200 mb-3">Predictive Insights</h3>
                <p className="text-slate-400">
                  AI-powered forecasting helps predict future energy demands, enabling proactive resource planning 
                  and preventing power shortages during peak usage periods.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden bg-gradient-to-br from-purple-900/30 to-purple-950/30 backdrop-blur-sm border border-purple-700/30 rounded-2xl p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-xl text-slate-200 mb-3">Anomaly Detection</h3>
                <p className="text-slate-400">
                  Identify unusual consumption patterns instantly. Detect equipment malfunctions, energy theft, 
                  or inefficient systems before they result in significant waste or damage.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden bg-gradient-to-br from-green-900/30 to-green-950/30 backdrop-blur-sm border border-green-700/30 rounded-2xl p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-14 h-14 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-xl text-slate-200 mb-3">Data-Driven Decisions</h3>
                <p className="text-slate-400">
                  Make informed decisions about energy infrastructure upgrades, solar panel installations, 
                  and load balancing based on concrete usage data and trends.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden bg-gradient-to-br from-orange-900/30 to-orange-950/30 backdrop-blur-sm border border-orange-700/30 rounded-2xl p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-7 h-7 text-orange-400" />
                </div>
                <h3 className="text-xl text-slate-200 mb-3">Behavioral Insights</h3>
                <p className="text-slate-400">
                  Understanding consumption patterns helps create awareness campaigns and incentivize 
                  energy-saving behaviors among students, faculty, and staff.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
