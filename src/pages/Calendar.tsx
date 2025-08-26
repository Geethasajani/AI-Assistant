import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, ChevronLeft, ChevronRight, MapPin, Users } from 'lucide-react';

const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');

  // Sample events
  const events = [
    {
      id: 1,
      title: 'Team Standup',
      start: new Date(2024, 11, 15, 9, 0),
      end: new Date(2024, 11, 15, 9, 30),
      color: 'bg-blue-500',
      attendees: 5
    },
    {
      id: 2,
      title: 'Client Presentation',
      start: new Date(2024, 11, 15, 14, 0),
      end: new Date(2024, 11, 15, 15, 30),
      color: 'bg-purple-500',
      location: 'Conference Room A',
      attendees: 8
    },
    {
      id: 3,
      title: 'Product Review',
      start: new Date(2024, 11, 16, 10, 0),
      end: new Date(2024, 11, 16, 11, 0),
      color: 'bg-emerald-500',
      attendees: 3
    },
    {
      id: 4,
      title: 'Marketing Strategy',
      start: new Date(2024, 11, 17, 13, 0),
      end: new Date(2024, 11, 17, 14, 30),
      color: 'bg-orange-500',
      location: 'Virtual',
      attendees: 12
    }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const getEventsForDay = (date: Date | null) => {
    if (!date) return [];
    return events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const upcomingEvents = events
    .filter(event => event.start >= new Date())
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 flex items-center">
            <CalendarIcon className="w-8 h-8 mr-3 text-blue-600" />
            Calendar
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            AI-powered smart scheduling and event management
          </p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Schedule Event
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Main Calendar */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
              </div>
              <div className="flex items-center space-x-2">
                {(['month', 'week', 'day'] as const).map((viewType) => (
                  <button
                    key={viewType}
                    onClick={() => setView(viewType)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      view === viewType
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Day headers */}
              {dayNames.map(day => (
                <div key={day} className="p-3 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {getDaysInMonth(currentDate).map((date, index) => {
                const dayEvents = getEventsForDay(date);
                const isCurrentDay = isToday(date);
                
                return (
                  <div
                    key={index}
                    className={`min-h-[120px] p-2 border border-slate-100 dark:border-slate-700 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50 ${
                      date ? 'cursor-pointer' : ''
                    } ${isCurrentDay ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : ''}`}
                  >
                    {date && (
                      <>
                        <div className={`text-sm font-medium mb-1 ${
                          isCurrentDay ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-slate-100'
                        }`}>
                          {date.getDate()}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 3).map(event => (
                            <div
                              key={event.id}
                              className={`${event.color} text-white text-xs px-2 py-1 rounded-md truncate`}
                              title={event.title}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="text-xs text-slate-500 px-2">
                              +{dayEvents.length - 3} more
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Today's Schedule */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-500" />
              Today's Schedule
            </h3>
            <div className="space-y-3">
              {events
                .filter(event => isToday(new Date(event.start)))
                .map(event => (
                  <div key={event.id} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${event.color.replace('bg-', 'bg-')}`}></div>
                    <div className="flex-1">
                      <div className="font-medium text-slate-900 dark:text-slate-100 text-sm">
                        {event.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - 
                        {event.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))
              }
              {events.filter(event => isToday(new Date(event.start))).length === 0 && (
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  No events scheduled for today
                </p>
              )}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Upcoming Events
            </h3>
            <div className="space-y-4">
              {upcomingEvents.map(event => (
                <div key={event.id} className="border-l-4 border-blue-500 pl-4">
                  <div className="font-medium text-slate-900 dark:text-slate-100">
                    {event.title}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {event.start.toLocaleDateString()} at{' '}
                    {event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    {event.location && (
                      <div className="flex items-center text-xs text-slate-500">
                        <MapPin className="w-3 h-3 mr-1" />
                        {event.location}
                      </div>
                    )}
                    <div className="flex items-center text-xs text-slate-500">
                      <Users className="w-3 h-3 mr-1" />
                      {event.attendees} attendees
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-700/50 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              AI Suggestions
            </h3>
            <div className="space-y-3">
              <div className="bg-white dark:bg-slate-800/50 rounded-lg p-3">
                <div className="font-medium text-sm text-slate-900 dark:text-slate-100">
                  📅 Best Meeting Time
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  2:00 PM - 3:00 PM has the highest attendance rate for team meetings
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800/50 rounded-lg p-3">
                <div className="font-medium text-sm text-slate-900 dark:text-slate-100">
                  ⏰ Time Block Suggestion
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Block 9:00 AM - 11:00 AM for deep work based on your productivity patterns
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;