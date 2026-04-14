import React, { useState } from 'react';
import { ThemeProvider } from './ThemeContext.jsx';
import HomePage from './components/HomePageWithTheme.jsx';
import StartLearning from './components/StartLearning.jsx';
import StudentLogin from './components/StudentLoginWithTheme.jsx';
import TeacherLogin from './components/TeacherLogin.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Profile from './components/Profile.jsx';
import Header from './components/HeaderWithTheme.jsx';
import Footer from './components/FooterWithTheme.jsx';

const AppContent = () => {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage setActivePage={setActivePage} />;
      case 'startLearning':
        return <StartLearning />;
      case 'studentLogin':
        return <StudentLogin setActivePage={setActivePage} />;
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 font-sans antialiased flex flex-col items-center relative overflow-x-hidden transition-colors duration-300">
      {/* Background decoration elements */}
      <div className="fixed top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-200/30 to-purple-200/30 dark:from-blue-800/20 dark:to-purple-800/20 rounded-full animate-float -z-10"></div>
      <div className="fixed top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-200/30 to-yellow-200/30 dark:from-pink-800/20 dark:to-yellow-800/20 rounded-full animate-pulse -z-10" style={{animationDelay: '1s'}}></div>
      <div className="fixed bottom-40 left-20 w-20 h-20 bg-gradient-to-r from-green-200/30 to-blue-200/30 dark:from-green-800/20 dark:to-blue-800/20 rounded-full animate-float -z-10" style={{animationDelay: '2s'}}></div>
      <div className="fixed bottom-20 right-10 w-28 h-28 bg-gradient-to-r from-purple-200/30 to-pink-200/30 dark:from-purple-800/20 dark:to-pink-800/20 rounded-full animate-pulse -z-10" style={{animationDelay: '3s'}}></div>

      {/* Subtle pattern overlay */}
      <div className="fixed inset-0 opacity-5 -z-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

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

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
