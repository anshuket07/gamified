import React, { useState, useEffect } from 'react';

const StartLearning = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/courses');
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        setError('Failed to load courses');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const getCardColor = (level) => {
    switch (level) {
      case 'Primary': return 'bg-blue-100';
      case 'Secondary': return 'bg-purple-100';
      case 'Higher Secondary': return 'bg-red-100';
      default: return 'bg-gray-100';
    }
  };

  const getButtonColor = (level) => {
    switch (level) {
      case 'Primary': return 'bg-blue-500 hover:bg-blue-600';
      case 'Secondary': return 'bg-purple-500 hover:bg-purple-600';
      case 'Higher Secondary': return 'bg-red-500 hover:bg-red-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="text-center p-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-4">Start Learning</h2>
        <p className="text-center">Loading courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-4">Start Learning</h2>
        <p className="text-center text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="text-center p-8">
      <h2 className="text-3xl font-bold text-blue-800 mb-4">Start Learning</h2>
      <p className="text-lg text-gray-600 mb-8">Choose your learning path and begin your educational journey!</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div key={course.id} className={`${getCardColor(course.level)} p-6 rounded-lg shadow-md`}>
            <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
            <p className="text-gray-600">{course.description}</p>
            <button className={`mt-4 text-white px-4 py-2 rounded ${getButtonColor(course.level)}`}>
              Start {course.level}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StartLearning;
