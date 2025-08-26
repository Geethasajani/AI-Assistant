import React from 'react';
import { useAI } from '../contexts/AIContext';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Calendar,
  MessageSquare,
  Zap,
  Target,
  Award,
  Activity,
  Brain
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { state } = useAI();

  const stats = [
    {
      title: 'Tasks Completed',
      value: state.tasks.filter(t => t.completed).length,
      total: state.tasks.length,
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20'
    },
    {
      title: 'Messages Today',
      value: state.messages.length,
      total: 50,
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Productivity Score',
      value: 87,
      total: 100,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Time Saved',
      value: 2.5,
      unit: 'hrs',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  const recentTasks = state.tasks.slice(-5);
  const recentMessages = state.messages.slice(-3);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Good morning! 👋
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Here's what's happening with your productivity today
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 px-4 py-2 rounded-xl border border-emerald-200/50 dark:border-emerald-700/50">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {state.currentAgent} AI Active
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const percentage = stat.total ? (stat.value / stat.total) * 100 : 100;
          
          return (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 group hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {stat.value}{stat.unit && <span className="text-sm text-slate-500 ml-1">{stat.unit}</span>}
                  </div>
                  {stat.total && (
                    <div className="text-sm text-slate-500">
                      / {stat.total}
                    </div>
                  )}
                </div>
              </div>
              <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-2">
                {stat.title}
              </h3>
              {stat.total && (
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full bg-gradient-to-r ${
                      stat.color === 'text-emerald-600' ? 'from-emerald-400 to-emerald-600' :
                      stat.color === 'text-blue-600' ? 'from-blue-400 to-blue-600' :
                      stat.color === 'text-purple-600' ? 'from-purple-400 to-purple-600' :
                      'from-orange-400 to-orange-600'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Recent Tasks
              </h2>
              <Target className="w-5 h-5 text-slate-400" />
            </div>
          </div>
          <div className="p-6">
            {recentTasks.length > 0 ? (
              <div className="space-y-4">
                {recentTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
                      task.completed
                        ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                        : 'bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${
                      task.completed ? 'bg-emerald-500' : 'bg-slate-400'
                    }`}></div>
                    <div className="flex-1">
                      <h3 className={`font-medium ${
                        task.completed 
                          ? 'text-emerald-700 dark:text-emerald-300 line-through' 
                          : 'text-slate-900 dark:text-slate-100'
                      }`}>
                        {task.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {task.category} • {task.priority} priority
                      </p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.priority === 'high' ? 'bg-red-100 text-red-700' :
                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {task.priority}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Target className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400">
                  No tasks yet. Start by creating your first task!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* AI Insights */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center mb-4">
              <Zap className="w-5 h-5 text-yellow-500 mr-2" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Quick Actions
              </h2>
            </div>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg hover:shadow-md transition-all duration-200 border border-blue-200/50 dark:border-blue-700/50">
                <div className="font-medium text-slate-900 dark:text-slate-100">Create New Task</div>
                <div className="text-sm text-slate-500">Add a task with AI assistance</div>
              </button>
              <button className="w-full text-left p-3 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-lg hover:shadow-md transition-all duration-200 border border-emerald-200/50 dark:border-emerald-700/50">
                <div className="font-medium text-slate-900 dark:text-slate-100">Schedule Meeting</div>
                <div className="text-sm text-slate-500">Smart calendar integration</div>
              </button>
              <button className="w-full text-left p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg hover:shadow-md transition-all duration-200 border border-purple-200/50 dark:border-purple-700/50">
                <div className="font-medium text-slate-900 dark:text-slate-100">Analyze Emails</div>
                <div className="text-sm text-slate-500">AI-powered email insights</div>
              </button>
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center mb-4">
              <Brain className="w-5 h-5 text-purple-500 mr-2" />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                AI Suggestions
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border border-yellow-200/50 dark:border-yellow-700/50">
                <div className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                  🎯 Focus Time Detected
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  You're most productive between 9-11 AM. Block this time for important tasks.
                </p>
              </div>
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200/50 dark:border-green-700/50">
                <div className="font-medium text-slate-900 dark:text-slate-100 mb-2">
                  📧 Email Optimization
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Consider batching email responses at 2 PM for better focus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Recent Activity
            </h2>
            <Activity className="w-5 h-5 text-slate-400" />
          </div>
        </div>
        <div className="p-6">
          {recentMessages.length > 0 ? (
            <div className="space-y-4">
              {recentMessages.map((message) => (
                <div key={message.id} className="flex items-start space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.isUser ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-emerald-100 dark:bg-emerald-900/50'
                  }`}>
                    {message.isUser ? '👤' : '🤖'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {message.isUser ? 'You' : state.currentAgent}
                      </span>
                      <span className="text-xs text-slate-500">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">
                      {message.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 dark:text-slate-400">
                No recent activity. Start a conversation with your AI assistant!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;