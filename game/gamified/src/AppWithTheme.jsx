import React, { useState } from 'react';
import HomePage from './components/HomePageWithTheme.jsx';
import StartLearning from './components/StartLearningWithTheme.jsx';
import TeacherLogin from './components/TeacherLoginWithTheme.jsx';
import Leaderboard from './components/LeaderboardWithTheme.jsx';
import Profile from './components/ProfileWithTheme.jsx';
import Header from './components/HeaderWithTheme.jsx';
import Footer from './components/FooterWithTheme.jsx';

const App = () => {
  const [activePage, setActivePage] = useState('home');

  const getPageBackground = () => {
    switch (activePage) {
      case 'home':
        return 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50';
      case 'startLearning':
        return 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50';
      case 'teacherLogin':
        return 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50';
      case 'leaderboard':
        return 'bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50';
      case 'profile':
        return 'bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50';
      default:
        return 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50';
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'startLearning':
        return <StartLearning />;
      case 'teacherLogin':
        return <TeacherLogin />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'profile':
        return <Profile />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className={`min-h-screen text-gray-900 font-sans antialiased flex flex-col items-center relative overflow-x-hidden transition-all duration-500 ${getPageBackground()}`}>
      {/* Enhanced Background decoration elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200/40 to-purple-200/40 rounded-full animate-float -z-10"></div>
      <div className="fixed top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-200/40 to-yellow-200/40 rounded-full animate-pulse -z-10" style={{animationDelay: '1s'}}></div>
      <div className="fixed bottom-40 left-20 w-20 h-20 bg-gradient-to-r from-green-200/40 to-blue-200/40 rounded-full animate-float -z-10" style={{animationDelay: '2s'}}></div>
      <div className="fixed bottom-20 right-10 w-28 h-28 bg-gradient-to-r from-purple-200/40 to-pink-200/40 rounded-full animate-pulse -z-10" style={{animationDelay: '3s'}}></div>

      {/* Additional floating elements */}
      <div className="fixed top-1/3 left-1/4 w-16 h-16 bg-gradient-to-r from-cyan-200/30 to-blue-200/30 rounded-full animate-float -z-10" style={{animationDelay: '4s'}}></div>
      <div className="fixed bottom-1/3 right-1/4 w-12 h-12 bg-gradient-to-r from-emerald-200/30 to-green-200/30 rounded-full animate-pulse -z-10" style={{animationDelay: '5s'}}></div>

      {/* Dynamic pattern overlay based on page */}
      <div className="fixed inset-0 opacity-5 -z-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      {/* Animated gradient overlay */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent animate-pulse"></div>
      </div>

      {/* Page-specific background elements */}
      {activePage === 'home' && (
        <>
          <div className="fixed top-10 left-1/3 w-40 h-40 bg-gradient-to-r from-blue-100/20 to-indigo-100/20 rounded-full animate-float -z-10" style={{animationDelay: '6s'}}></div>
          <div className="fixed bottom-10 right-1/3 w-36 h-36 bg-gradient-to-r from-purple-100/20 to-pink-100/20 rounded-full animate-pulse -z-10" style={{animationDelay: '7s'}}></div>
        </>
      )}

      {activePage === 'startLearning' && (
        <>
          <div className="fixed top-10 right-1/3 w-40 h-40 bg-gradient-to-r from-green-100/20 to-emerald-100/20 rounded-full animate-float -z-10" style={{animationDelay: '6s'}}></div>
          <div className="fixed bottom-10 left-1/3 w-36 h-36 bg-gradient-to-r from-teal-100/20 to-cyan-100/20 rounded-full animate-pulse -z-10" style={{animationDelay: '7s'}}></div>
        </>
      )}

      {activePage === 'teacherLogin' && (
        <>
          <div className="fixed top-10 left-1/2 w-40 h-40 bg-gradient-to-r from-indigo-100/20 to-purple-100/20 rounded-full animate-float -z-10" style={{animationDelay: '6s'}}></div>
          <div className="fixed bottom-10 right-1/2 w-36 h-36 bg-gradient-to-r from-blue-100/20 to-indigo-100/20 rounded-full animate-pulse -z-10" style={{animationDelay: '7s'}}></div>
        </>
      )}

      {activePage === 'leaderboard' && (
        <>
          <div className="fixed top-10 right-1/4 w-40 h-40 bg-gradient-to-r from-yellow-100/20 to-orange-100/20 rounded-full animate-float -z-10" style={{animationDelay: '6s'}}></div>
          <div className="fixed bottom-10 left-1/4 w-36 h-36 bg-gradient-to-r from-red-100/20 to-yellow-100/20 rounded-full animate-pulse -z-10" style={{animationDelay: '7s'}}></div>
        </>
      )}

      {activePage === 'profile' && (
        <>
          <div className="fixed top-10 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-100/20 to-pink-100/20 rounded-full animate-float -z-10" style={{animationDelay: '6s'}}></div>
          <div className="fixed bottom-10 right-1/4 w-36 h-36 bg-gradient-to-r from-rose-100/20 to-purple-100/20 rounded-full animate-pulse -z-10" style={{animationDelay: '7s'}}></div>
        </>
      )}

      <Header setActivePage={setActivePage} />

      <main className="w-full max-w-7xl px-4 md:px-8 mt-24 relative z-10">
        {/* Page transition wrapper */}
        <div className="animate-fadeInUp">
          {renderPage()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
