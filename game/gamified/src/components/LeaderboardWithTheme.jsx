import React from 'react';

const LeaderboardWithTheme = () => {
  const leaderboardData = [
    {
      rank: 1,
      name: 'Aayu',
      points: 850,
      level: 'Expert',
      badge: '🥇',
      avatar: '👑',
      streak: 15,
      achievements: ['🎯', '🏆', '⭐'],
      progress: 95
    },
    {
      rank: 2,
      name: 'Nikita',
      points: 500,
      level: 'Advanced',
      badge: '🥈',
      avatar: '🚀',
      streak: 8,
      achievements: ['🎯', '⭐'],
      progress: 78
    },
    {
      rank: 3,
      name: 'Tanney',
      points: 420,
      level: 'Intermediate',
      badge: '🥉',
      avatar: '🎓',
      streak: 5,
      achievements: ['🎯'],
      progress: 65
    },
    {
      rank: 4,
      name: 'Raj',
      points: 380,
      level: 'Beginner',
      badge: '🎖️',
      avatar: '📚',
      streak: 3,
      achievements: ['🎯'],
      progress: 58
    },
    {
      rank: 5,
      name: 'Priya',
      points: 320,
      level: 'Beginner',
      badge: '🎖️',
      avatar: '💡',
      streak: 2,
      achievements: ['🎯'],
      progress: 45
    },
  ];

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'from-yellow-400 to-yellow-600';
      case 2: return 'from-gray-300 to-gray-500';
      case 3: return 'from-orange-400 to-orange-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const getRankBg = (rank) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300';
      case 2: return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300';
      case 3: return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300';
      default: return 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300';
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-16 p-8 bg-white rounded-3xl shadow-2xl border border-gray-200 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-200/20 to-orange-200/20 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-200/20 to-purple-200/20 rounded-full translate-y-12 -translate-x-12"></div>

      {/* Header */}
      <div className="relative z-10 text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse shadow-lg">
            <span className="text-3xl">🏆</span>
          </div>
          <h2 className="text-4xl font-bold gradient-text">Leaderboard</h2>
        </div>
        <p className="text-gray-600 text-lg">Top performers in the gamified learning journey!</p>
      </div>

      {/* Leaderboard Cards */}
      <div className="relative z-10 space-y-4">
        {leaderboardData.map(({ rank, name, points, level, badge, avatar, streak, achievements, progress }) => (
          <div
            key={rank}
            className={`group relative p-6 rounded-2xl shadow-lg border-2 transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${getRankBg(rank)}`}
          >
            {/* Rank Badge */}
            <div className={`absolute -left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r ${getRankColor(rank)} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
              {rank}
            </div>

            {/* Main Content */}
            <div className="flex items-center justify-between ml-8">
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    {avatar}
                  </div>
                  {/* Badge */}
                  <div className="absolute -top-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                    <span className="text-lg">{badge}</span>
                  </div>
                </div>

                {/* User Info */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    {name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-3 py-1 bg-white/70 rounded-full text-sm font-medium text-gray-700">
                      {level}
                    </span>
                    <span className="text-sm text-gray-600">🔥 {streak} day streak</span>
                  </div>
                </div>
              </div>

              {/* Points and Progress */}
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  {points} <span className="text-sm text-gray-500">pts</span>
                </div>

                {/* Progress Bar */}
                <div className="w-32 bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className={`h-3 rounded-full bg-gradient-to-r ${getRankColor(rank)} transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                {/* Achievements */}
                <div className="flex gap-1 justify-end">
                  {achievements.map((achievement, index) => (
                    <span
                      key={index}
                      className="text-lg animate-bounce"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
          </div>
        ))}
      </div>

      {/* Bottom Stats */}
      <div className="relative z-10 mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">1,247</div>
          <div className="text-sm text-gray-600">Total Students</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">15,420</div>
          <div className="text-sm text-gray-600">Total Points</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">847</div>
          <div className="text-sm text-gray-600">Achievements</div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardWithTheme;
