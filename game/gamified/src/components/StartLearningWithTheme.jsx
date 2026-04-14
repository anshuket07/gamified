import React, { useState } from 'react';

const StartLearningWithTheme = () => {
  const [hoveredLevel, setHoveredLevel] = useState(null);

  const levels = [
    {
      id: 'primary',
      title: 'Primary Level',
      subtitle: 'Grades 6-8',
      icon: '🎒',
      emoji: '🌟',
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      buttonColor: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      description: 'Fun and interactive lessons designed for young learners with engaging games and activities.',
      features: [
        'Interactive Games & Quizzes',
        'Progress Tracking',
        'Parental Reports',
        'Reward System'
      ],
      stats: {
        students: '2,500+',
        modules: '150+',
        completion: '85%'
      },
      difficulty: 'Beginner Friendly',
      duration: '30-45 min/day',
      subjects: ['Math', 'Science', 'English', 'Social Studies']
    },
    {
      id: 'secondary',
      title: 'Secondary Level',
      subtitle: 'Grades 9-10',
      icon: '🚀',
      emoji: '⚡',
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      buttonColor: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      description: 'Advanced challenges and competitive learning designed to prepare students for higher education.',
      features: [
        'Challenge Mode',
        'Leaderboards',
        'Skill Assessments',
        'Peer Competition'
      ],
      stats: {
        students: '3,200+',
        modules: '200+',
        completion: '78%'
      },
      difficulty: 'Intermediate',
      duration: '45-60 min/day',
      subjects: ['Advanced Math', 'Physics', 'Chemistry', 'Biology', 'English Literature']
    },
    {
      id: 'higher-secondary',
      title: 'Higher Secondary',
      subtitle: 'Grades 11-12',
      icon: '🎯',
      emoji: '🏆',
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100',
      borderColor: 'border-red-200',
      textColor: 'text-red-700',
      buttonColor: 'from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
      description: 'In-depth topics and comprehensive preparation for competitive exams and career guidance.',
      features: [
        'Advanced Topics',
        'Mock Tests',
        'Career Guidance',
        'Expert Sessions'
      ],
      stats: {
        students: '1,800+',
        modules: '180+',
        completion: '92%'
      },
      difficulty: 'Advanced',
      duration: '60-90 min/day',
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Economics']
    }
  ];

  return (
    <div className="min-h-screen relative py-16">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 bg-pattern-dots opacity-20 -z-10"></div>

      {/* Floating Background Elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gradient-to-r from-green-200/30 to-emerald-200/30 rounded-full animate-float -z-10"></div>
      <div className="fixed top-40 right-20 w-24 h-24 bg-gradient-to-r from-blue-200/30 to-cyan-200/30 rounded-full animate-pulse -z-10" style={{animationDelay: '1s'}}></div>
      <div className="fixed bottom-40 left-20 w-20 h-20 bg-gradient-to-r from-teal-200/30 to-green-200/30 rounded-full animate-float -z-10" style={{animationDelay: '2s'}}></div>
      <div className="fixed bottom-20 right-10 w-28 h-28 bg-gradient-to-r from-emerald-200/30 to-blue-200/30 rounded-full animate-pulse -z-10" style={{animationDelay: '3s'}}></div>

      {/* Additional Decorative Elements */}
      <div className="fixed top-1/3 left-1/4 w-16 h-16 bg-gradient-to-r from-green-200/20 to-teal-200/20 rounded-full animate-float -z-10" style={{animationDelay: '4s'}}></div>
      <div className="fixed bottom-1/3 right-1/4 w-12 h-12 bg-gradient-to-r from-cyan-200/20 to-blue-200/20 rounded-full animate-pulse -z-10" style={{animationDelay: '5s'}}></div>

      <div className="container mx-auto px-4 relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl animate-pulse">
              🎓
            </div>
            <h1 className="text-5xl font-bold gradient-text">Start Your Learning Journey</h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Choose your perfect learning path and embark on an exciting educational adventure filled with games, challenges, and achievements!
          </p>
          <div className="w-32 h-1 gradient-bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Level Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {levels.map((level, index) => (
            <div
              key={level.id}
              className={`group relative bg-gradient-to-br ${level.bgGradient} p-8 rounded-3xl shadow-xl border-2 ${level.borderColor} transform transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onMouseEnter={() => setHoveredLevel(level.id)}
              onMouseLeave={() => setHoveredLevel(null)}
            >
              {/* Background decorations */}
              <div className="absolute top-4 right-4 text-4xl opacity-20 group-hover:opacity-40 transition-all duration-300 group-hover:scale-110">
                {level.emoji}
              </div>
              <div className="absolute bottom-4 left-4 text-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-300 animate-pulse">
                ✨
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>

              {/* Header */}
              <div className="relative z-10 text-center mb-6">
                <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-all duration-300 animate-float shadow-lg">
                  {level.icon}
                </div>
                <h3 className={`text-2xl font-bold ${level.textColor} mb-2 group-hover:text-yellow-600 transition-colors duration-300`}>
                  {level.title}
                </h3>
                <p className="text-sm opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {level.subtitle}
                </p>
                <div className="w-16 h-1 bg-current mx-auto rounded-full mt-2 opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              </div>

              {/* Description */}
              <div className="relative z-10 mb-6">
                <p className="text-gray-700 text-sm leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                  {level.description}
                </p>
              </div>

              {/* Features */}
              <div className="relative z-10 mb-6">
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <span>🎯</span> Key Features
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {level.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs bg-white/50 rounded-lg px-2 py-1 group-hover:bg-white/70 transition-colors duration-300"
                    >
                      <span className="text-green-500">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="relative z-10 mb-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-gray-800">{level.stats.students}</div>
                    <div className="text-xs text-gray-600">Students</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-800">{level.stats.modules}</div>
                    <div className="text-xs text-gray-600">Modules</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-800">{level.stats.completion}</div>
                    <div className="text-xs text-gray-600">Complete</div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="relative z-10 mb-6">
                <div className="bg-white/50 rounded-xl p-4 group-hover:bg-white/70 transition-colors duration-300">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-700">Difficulty:</span>
                      <span className="text-gray-600 ml-1">{level.difficulty}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Duration:</span>
                      <span className="text-gray-600 ml-1">{level.duration}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="font-semibold text-gray-700">Subjects:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {level.subjects.map((subject, idx) => (
                        <span key={idx} className="text-xs bg-white/70 px-2 py-1 rounded-full">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative z-10 mb-6">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${level.gradient} transition-all duration-500`}
                    style={{ width: hoveredLevel === level.id ? '100%' : '60%' }}
                  ></div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="relative z-10">
                <button className={`w-full py-4 px-6 bg-gradient-to-r ${level.buttonColor} text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 group-hover:shadow-lg flex items-center justify-center gap-3`}>
                  <span className="text-xl group-hover:animate-bounce">🚀</span>
                  Start {level.title}
                  <span className="text-xl group-hover:animate-bounce">🎯</span>
                </button>
              </div>

              {/* Hover effects */}
              <div className="absolute inset-0 rounded-3xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-20"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-3xl border border-green-100 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Not sure which level to choose?</h3>
          <p className="text-gray-600 mb-6">Take our quick assessment quiz to find the perfect learning path for you!</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              📝 Take Assessment Quiz
            </button>
            <button className="bg-white text-gray-700 px-8 py-3 rounded-xl font-semibold border-2 border-gray-200 hover:border-green-300 hover:text-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
              📞 Speak to Counselor
            </button>
          </div>
        </div>

        {/* Achievement Preview */}
        <div className="mt-16 bg-gradient-to-r from-yellow-50 to-orange-50 p-8 rounded-3xl border border-yellow-100">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-yellow-800 mb-2">🎉 What You'll Achieve</h3>
            <p className="text-yellow-700">Join thousands of successful students who have transformed their learning experience</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">🏆</div>
              <div className="font-bold text-yellow-800">Achievements</div>
              <div className="text-sm text-yellow-700">Unlock badges & certificates</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📊</div>
              <div className="font-bold text-yellow-800">Progress</div>
              <div className="text-sm text-yellow-700">Track your improvement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🎮</div>
              <div className="font-bold text-yellow-800">Fun Learning</div>
              <div className="text-sm text-yellow-700">Games & interactive content</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">👥</div>
              <div className="font-bold text-yellow-800">Community</div>
              <div className="text-sm text-yellow-700">Learn with friends</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartLearningWithTheme;
