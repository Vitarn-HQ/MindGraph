import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, TrendingUp, Calendar, Activity, Target, Zap, Heart, Sparkles } from 'lucide-react'

function App() {
  const [metrics, setMetrics] = useState([
    { id: 1, name: 'Mood Stability', value: 75, trend: 'up', history: [65, 70, 72, 75, 78] },
    { id: 2, name: 'Sleep Quality', value: 68, trend: 'up', history: [60, 62, 65, 68, 70] },
    { id: 3, name: 'Stress Level', value: 42, trend: 'down', history: [55, 50, 48, 45, 42] },
    { id: 4, name: 'Focus Score', value: 82, trend: 'up', history: [70, 75, 78, 80, 82] },
  ])
  const [milestones, setMilestones] = useState([
    { id: 1, title: '30-Day Streak', completed: true, date: '2024-01-10' },
    { id: 2, title: 'Mood Target', completed: true, date: '2024-01-12' },
    { id: 3, title: 'Sleep Goal', completed: false, date: null },
    { id: 4, title: 'Focus Mastery', completed: false, date: null },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 3)),
        history: [...metric.history.slice(-4), Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 3))]
      })))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-400' : 'text-red-400'
  }

  const getProgressColor = (value) => {
    if (value > 70) return 'from-green-500 to-emerald-500'
    if (value > 40) return 'from-yellow-500 to-amber-500'
    return 'from-red-500 to-orange-500'
  }

  const avgScore = metrics.reduce((acc, m) => acc + m.value, 0) / metrics.length
  const completedMilestones = milestones.filter(m => m.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent mb-4"
          >
            MindGraph
          </motion.h1>
          <p className="text-gray-400 text-lg">Interactive Mental Health Progress Mapper</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                Overall Wellness
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4"
                >
                  <Brain className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{avgScore.toFixed(0)}</div>
                <div className="text-gray-400">Wellness Score</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">Active Days</span>
                  </div>
                  <span className="text-purple-400 text-sm">45</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-pink-400" />
                    <span className="text-sm">Milestones</span>
                  </div>
                  <span className="text-pink-400 text-sm">{completedMilestones}/{milestones.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-rose-400" />
                    <span className="text-sm">Streak</span>
                  </div>
                  <span className="text-rose-400 text-sm">12 days</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                Milestones
              </h2>
              
              <div className="space-y-2">
                {milestones.map((milestone) => (
                  <div key={milestone.id} className={`p-3 rounded-xl border ${milestone.completed ? 'bg-green-500/10 border-green-500/20' : 'bg-white/5 border-white/10'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{milestone.title}</span>
                      {milestone.completed ? (
                        <Heart className="w-4 h-4 text-green-400" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    {milestone.date && (
                      <div className="text-xs text-gray-400 mt-1">Completed: {milestone.date}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                Mental Health Metrics
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {metrics.map((metric) => (
                  <motion.div
                    key={metric.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{metric.name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm ${getTrendColor(metric.trend)}`}>
                          {metric.trend === 'up' ? '↑' : '↓'}
                        </span>
                        <span className="text-2xl font-bold">{metric.value.toFixed(0)}</span>
                      </div>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-3 mb-3">
                      <motion.div
                        className={`h-3 rounded-full bg-gradient-to-r ${getProgressColor(metric.value)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.value}%` }}
                      />
                    </div>

                    <div className="flex items-center gap-1">
                      {metric.history.map((val, i) => (
                        <div
                          key={i}
                          className={`h-8 flex-1 rounded ${val > 70 ? 'bg-green-500/30' : val > 40 ? 'bg-yellow-500/30' : 'bg-red-500/30'}`}
                          style={{ height: `${val}%` }}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{metrics.length}</div>
            <div className="text-gray-400 text-sm">Tracked Metrics</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">{avgScore.toFixed(0)}</div>
            <div className="text-gray-400 text-sm">Average Score</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-rose-400">AI</div>
            <div className="text-gray-400 text-sm">Pattern Analysis</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-fuchsia-400">12</div>
            <div className="text-gray-400 text-sm">Day Streak</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
