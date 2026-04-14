import React, { useState } from 'react';

const ProfileWithTheme = () => {
  const [name, setName] = useState('Raj Rajput');
  const [email, setEmail] = useState('raj11@example.com');
  const [level, setLevel] = useState('Secondary');
  const [points, setPoints] = useState(850);
  const [streak, setStreak] = useState(12);
  const [completedLessons, setCompletedLessons] = useState(47);

  const handleSave = () => {
    // Handle save logic here
    alert('Profile updated successfully! 🎉');
  };

  const achievements = [
    { icon: '🎯', title: 'Perfect Score', description: 'Scored 100% on 5 quizzes', unlocked: true },
    { icon: '🔥', title: 'Streak Master', description: '7-day learning streak', unlocked: true },
    { icon: '🏆', title: 'Quiz Champion', description: 'Top 10% in weekly quiz', unlocked: true },
    { icon: '⭐', title: 'Star Student', description: 'Excellent performance', unlocked: true },
    { icon: '🚀', title: 'Speed Learner', description: 'Complete 10 lessons quickly', unlocked: false },
    { icon: '💎', title: 'Gem Collector', description: 'Collect 1000 points', unlocked: false },
  ];

  const stats = [
    { label: 'Total Points', value: points, icon: '💎', color: 'text-blue-600' },
    { label: 'Current Streak', value: `${streak} days`, icon: '🔥', color: 'text-orange-600' },
    { label: 'Lessons Done', value: completedLessons, icon: '📚', color: 'text-green-600' },
    { label: 'Achievements', value: '4/6', icon: '🏆', color: 'text-purple-600' },
  ];

  const progressData = [
    { subject: 'Mathematics', progress: 85, color: 'from-blue-500 to-blue-600' },
    { subject: 'Science', progress: 72, color: 'from-green-500 to-green-600' },
    { subject: 'English', progress: 90, color: 'from-purple-500 to-purple-600' },
    { subject: 'History', progress: 65, color: 'from-yellow-500 to-yellow-600' },
  ];

  return (
    <div className="max-w-5xl mx-auto mt-16 p-8 bg-white rounded-3xl shadow-2xl border border-gray-200 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full -translate-y-20 translate-x-20"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-pink-200/20 to-yellow-200/20 rounded-full translate-y-16 -translate-x-16"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg animate-pulse">
              {name.charAt(0)}
            </div>
            <div>
              <h2 className="text-4xl font-bold gradient-text">{name}</h2>
              <p className="text-gray-600 text-lg">{email}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-sm font-bold text-blue-700 border border-blue-200">
                  {level} Level
                </span>
                <span className="px-3 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full text-sm font-bold text-yellow-700 border border-yellow-200">
                  🔥 {streak} day streak
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="text-center">
                <div className={`text-3xl mb-2 ${stat.color}`}>{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Edit Profile */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl shadow-lg border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span>👤</span> Edit Profile
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="shadow appearance-none border border-gray-300 rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-blue-500 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="shadow appearance-none border border-gray-300 rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-blue-500 transition-all duration-300"
                />
              </div>
              <button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                💾 Save Changes
              </button>
            </div>
          </div>

          {/* Subject Progress */}
          <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-2xl shadow-lg border border-green-100">
            <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
              <span>📊</span> Subject Progress
            </h3>
            <div className="space-y-4">
              {progressData.map((subject, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-700">{subject.subject}</span>
                    <span className="text-sm text-gray-600">{subject.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full bg-gradient-to-r ${subject.color} transition-all duration-500`}
                      style={{ width: `${subject.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-8 bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl shadow-lg border border-yellow-100">
          <h3 className="text-2xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
            <span>🏆</span> Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  achievement.unlocked
                    ? 'bg-white border-yellow-300 shadow-md hover:shadow-lg'
                    : 'bg-gray-100 border-gray-300 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <h4 className={`font-bold ${achievement.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                      {achievement.title}
                    </h4>
                    <p className={`text-sm ${achievement.unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.unlocked && (
                    <div className="ml-auto">
                      <span className="text-yellow-500 text-xl">✨</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Level Progress */}
        <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-2xl shadow-lg border border-purple-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-purple-800 mb-2">Next Level Progress</h3>
            <p className="text-gray-600 mb-4">150 more points to reach Expert Level!</p>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
              <div
                className="h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                style={{ width: '85%' }}
              ></div>
            </div>
            <div className="flex justify-center gap-4 text-sm text-gray-600">
              <span>Current: 850 pts</span>
              <span>→</span>
              <span>Goal: 1000 pts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileWithTheme;
