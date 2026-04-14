import React, { useState } from 'react';

const StudentLoginWithTheme = ({ setActivePage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        alert(`Welcome, ${data.user.name}! 🎓`);
        // Here you could store user data in context or localStorage
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const studentStats = [
    { icon: '🎓', number: '10K+', label: 'Active Students' },
    { icon: '🏆', number: '5K+', label: 'Achievements Earned' },
    { icon: '📚', number: '500+', label: 'Learning Modules' },
    { icon: '⭐', number: '95%', label: 'Completion Rate' }
  ];

  const features = [
    {
      icon: '🎮',
      title: 'Gamified Learning',
      description: 'Learn through interactive games, challenges, and rewards that make education fun'
    },
    {
      icon: '📊',
      title: 'Progress Tracking',
      description: 'Monitor your learning journey with detailed analytics and performance insights'
    },
    {
      icon: '🏅',
      title: 'Achievements & Badges',
      description: 'Earn badges, unlock levels, and compete with friends on the leaderboard'
    },
    {
      icon: '🤝',
      title: 'Collaborative Learning',
      description: 'Connect with peers, join study groups, and learn together in a supportive community'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl animate-pulse">
              🎓
            </div>
            <h1 className="text-5xl font-bold gradient-text">Student Portal</h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Embark on an exciting learning adventure with interactive challenges, personalized progress tracking, and gamified education
          </p>
          <div className="w-32 h-1 gradient-bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Side - Features */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Choose Vidyoom for Learning?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 hover:scale-105"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="text-3xl mb-3">{feature.icon}</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-8 rounded-3xl text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">Join Our Learning Community</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {studentStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold">{stat.number}</div>
                    <div className="text-sm opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/50">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">🎯 Student Benefits</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">Interactive learning modules with gamification</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">Personalized learning paths and recommendations</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">Real-time progress tracking and analytics</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">Competitive leaderboards and achievements</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">24/7 access to learning resources</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex flex-col justify-center">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/50">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold gradient-text mb-3">Welcome Back, Student!</h2>
                <p className="text-gray-600">Sign in to continue your learning journey</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-3" htmlFor="email">
                    📧 Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-4 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-lg"
                      placeholder="student@school.edu"
                      required
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      📧
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-3" htmlFor="password">
                    🔒 Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-4 pr-12 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-lg"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl focus:outline-none focus:shadow-outline transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[120px] justify-center"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Signing In...
                      </>
                    ) : (
                      <>
                        🚀 Sign In
                      </>
                    )}
                  </button>
                  <a href="#" className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800 transition-colors duration-300">
                    Forgot Password?
                  </a>
                </div>
              </form>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center gap-2 text-green-700">
                  <span className="text-lg">🔒</span>
                  <span className="font-semibold">Secure Login</span>
                </div>
                <p className="text-sm text-green-600 mt-1">
                  Your data is protected with enterprise-grade security
                </p>
              </div>

              {/* Sign Up Link */}
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  New to Vidyoom?{' '}
                  <a href="#" className="font-bold text-blue-500 hover:text-blue-800 transition-colors duration-300">
                    Create Student Account
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <button className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-white/50 hover:bg-white/90 transition-all duration-300 flex items-center gap-3">
                <span className="text-2xl">📞</span>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">Need Help?</div>
                  <div className="text-sm text-gray-600">Contact Support</div>
                </div>
              </button>
              <button className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-white/50 hover:bg-white/90 transition-all duration-300 flex items-center gap-3">
                <span className="text-2xl">📚</span>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">Resources</div>
                  <div className="text-sm text-gray-600">Learning Guides</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-8 rounded-3xl border border-yellow-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-yellow-800 mb-4">🎓 Ready to Start Learning?</h3>
            <p className="text-yellow-700 mb-6">
              Join thousands of students who are already enjoying gamified learning with Vidyoom
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => setActivePage('startLearning')}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                📋 Explore Courses
              </button>
              <button
                onClick={() => setActivePage('leaderboard')}
                className="bg-white text-yellow-800 px-8 py-3 rounded-xl font-semibold border-2 border-yellow-300 hover:border-yellow-400 hover:text-yellow-900 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                🏆 View Leaderboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLoginWithTheme;
