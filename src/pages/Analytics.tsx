import React from 'react';
import { BarChart3, TrendingUp, Clock, Target, Zap, Calendar, MessageSquare, CheckCircle2 } from 'lucide-react';

const Analytics: React.FC = () => {
  // Sample analytics data
  const productivityData = [
    { day: 'Mon', score: 85, tasks: 12, time: 7.5 },
    { day: 'Tue', score: 92, tasks: 15, time: 8.2 },
    { day: 'Wed', score: 78, tasks: 9, time: 6.8 },
    { day: 'Thu', score: 95, tasks: 18, time: 9.1 },
    { day: 'Fri', score: 88, tasks: 14, time: 7.9 },
    { day: 'Sat', score: 65, tasks: 6, time: 4.5 },
    { day: 'Sun', score: 45, tasks: 3, time: 2.1 }
  ];

  const categoryData = [
    { name: 'Work', value: 45, color: 'bg-blue-500' },
    { name: 'Personal', value: 25, color: 'bg-emerald-500' },
    { name: 'Learning', value: 20, color: 'bg-purple-500' },
    { name: 'Health', value: 10, color: 'bg-orange-500' }
  ];

  const aiInsights = [
    {
      title: 'Peak Productivity Hours',
      description: 'You\'re most productive between 9 AM and 11 AM. Schedule important tasks during this window.',
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Task Completion Pattern',
      description: 'You complete 23% more tasks on Tuesdays and Thursdays. Plan accordingly.',
      icon: Target,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20'
    },
    {
      title: 'Focus Time Optimization',
      description: 'Breaking work into 45-minute blocks increases your completion rate by 18%.',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ];

  const maxScore = Math.max(...productivityData.map(d => d.score));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 flex items-center">
            <BarChart3 className="w-8 h-8 mr-3 text-blue-600" />
            Analytics
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            AI-powered insights into your productivity patterns
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 px-4 py-2 rounded-xl border border-emerald-200/50 dark:border-emerald-700/50">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                +12% this week
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">87</div>
              <div className="text-sm text-slate-500">Avg Score</div>
            </div>
          </div>
          <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-2">
            Weekly Productivity
          </h3>
          <div className="flex items-center text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            +5.2% from last week
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">77</div>
              <div className="text-sm text-slate-500">This Week</div>
            </div>
          </div>
          <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-2">
            Tasks Completed
          </h3>
          <div className="flex items-center text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            +12 from last week
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">46.1</div>
              <div className="text-sm text-slate-500">Hours</div>
            </div>
          </div>
          <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-2">
            Focus Time
          </h3>
          <div className="flex items-center text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            +3.2 hours
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6 text-orange-600" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">234</div>
              <div className="text-sm text-slate-500">This Week</div>
            </div>
          </div>
          <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-2">
            AI Interactions
          </h3>
          <div className="flex items-center text-sm text-emerald-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            +18% engagement
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Productivity Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Weekly Productivity Trends
            </h2>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-slate-500">Productivity Score</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-slate-500">Tasks Completed</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {productivityData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-8 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {data.day}
                </div>
                <div className="flex-1 space-y-2">
                  {/* Productivity Score Bar */}
                  <div className="flex items-center space-x-2">
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                      <div 
                        className="h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500" 
                        style={{ width: `${(data.score / 100) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100 w-8">
                      {data.score}
                    </span>
                  </div>
                  {/* Tasks Completed Bar */}
                  <div className="flex items-center space-x-2">
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                      <div 
                        className="h-2 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500" 
                        style={{ width: `${(data.tasks / 20) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100 w-8">
                      {data.tasks}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Categories */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-6">
            Task Categories
          </h2>
          <div className="space-y-4">
            {categoryData.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {category.name}
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {category.value}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 ${category.color} rounded-full transition-all duration-500`}
                    style={{ width: `${category.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Time Distribution */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Time Distribution
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">6.2</div>
                <div className="text-xs text-slate-500">Avg Hours/Day</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">11</div>
                <div className="text-xs text-slate-500">Tasks/Day</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            AI-Powered Insights
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {aiInsights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <div key={index} className={`${insight.bgColor} rounded-xl p-6 border border-opacity-20`}>
                <div className={`w-12 h-12 ${insight.bgColor.replace('50', '100').replace('dark:bg-', 'dark:bg-')} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${insight.color}`} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  {insight.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {insight.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Summary */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-lg p-8 text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">This Week's Performance</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold mb-2">87%</div>
              <div className="text-blue-100">Overall Score</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">+12%</div>
              <div className="text-blue-100">Improvement</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">77</div>
              <div className="text-blue-100">Tasks Done</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">46h</div>
              <div className="text-blue-100">Focus Time</div>
            </div>
          </div>
          <p className="text-blue-100 mt-6">
            You're performing exceptionally well! Your productivity has increased by 12% this week. 
            Keep up the great work and maintain your focus during peak hours.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;