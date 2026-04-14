const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data
let users = [
  { id: 1, name: 'Raj Rajput', email: 'raj11@example.com', password: 'password', level: 'Secondary', points: 850 },
  { id: 2, name: 'Aayu', email: 'aayu@example.com', password: 'password', level: 'Primary', points: 500 },
  { id: 3, name: 'Nikita', email: 'nikita@example.com', password: 'password', level: 'Higher Secondary', points: 420 },
  { id: 4, name: 'Tanney', email: 'tanney@example.com', password: 'password', level: 'Secondary', points: 300 },
];

let leaderboard = users.map(user => ({ rank: 0, name: user.name, points: user.points })).sort((a, b) => b.points - a.points);
leaderboard.forEach((item, index) => item.rank = index + 1);

let courses = [
  { id: 1, title: 'Primary Level', description: 'Fun and interactive lessons for grades 6-8.', level: 'Primary' },
  { id: 2, title: 'Secondary Level', description: 'Advanced challenges for grades 9-10.', level: 'Secondary' },
  { id: 3, title: 'Higher Secondary', description: 'In-depth topics for grades 11-12.', level: 'Higher Secondary' },
];

let lessons = [
  { id: 1, courseId: 1, title: 'Introduction to Algebra', description: 'Basic concepts of algebra.', content: 'Algebra is...' },
  { id: 2, courseId: 1, title: 'Geometry Basics', description: 'Shapes and figures.', content: 'Geometry involves...' },
  { id: 3, courseId: 2, title: 'Advanced Algebra', description: 'Quadratic equations.', content: 'Quadratics are...' },
  { id: 4, courseId: 2, title: 'Trigonometry', description: 'Sine, cosine, tangent.', content: 'Trig functions...' },
  { id: 5, courseId: 3, title: 'Calculus Fundamentals', description: 'Limits and derivatives.', content: 'Calculus starts...' },
];

let quizzes = [
  { id: 1, lessonId: 1, questions: [
    { id: 1, question: 'What is 2+2?', options: ['3', '4', '5'], answer: '4', points: 10 },
    { id: 2, question: 'What is x in 2x=4?', options: ['1', '2', '3'], answer: '2', points: 10 }
  ]},
  { id: 2, lessonId: 2, questions: [
    { id: 1, question: 'What is a square?', options: ['Circle', 'Triangle', '4 sides equal'], answer: '4 sides equal', points: 10 }
  ]},
  // Add more as needed
];

// Routes
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, level: user.level, points: user.points } });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboard);
});

app.get('/api/profile/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  if (user) {
    res.json({ id: user.id, name: user.name, email: user.email, level: user.level, points: user.points });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

app.put('/api/profile/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, email } = req.body;
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex].name = name;
    users[userIndex].email = email;
    res.json({ success: true, user: users[userIndex] });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

app.get('/api/courses', (req, res) => {
  res.json(courses);
});

app.get('/api/lessons/:courseId', (req, res) => {
  const courseId = parseInt(req.params.courseId);
  const courseLessons = lessons.filter(lesson => lesson.courseId === courseId);
  res.json(courseLessons);
});

app.get('/api/quizzes/:lessonId', (req, res) => {
  const lessonId = parseInt(req.params.lessonId);
  const quiz = quizzes.find(q => q.lessonId === lessonId);
  if (quiz) {
    res.json(quiz);
  } else {
    res.status(404).json({ message: 'Quiz not found' });
  }
});

app.post('/api/submit-quiz', (req, res) => {
  const { userId, quizId, answers } = req.body;
  const quiz = quizzes.find(q => q.id === quizId);
  if (!quiz) {
    return res.status(404).json({ message: 'Quiz not found' });
  }
  let score = 0;
  quiz.questions.forEach((q, index) => {
    if (answers[index] === q.answer) {
      score += q.points;
    }
  });
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex].points += score;
    // Update leaderboard
    leaderboard = users.map(user => ({ rank: 0, name: user.name, points: user.points })).sort((a, b) => b.points - a.points);
    leaderboard.forEach((item, index) => item.rank = index + 1);
    res.json({ success: true, score, newPoints: users[userIndex].points });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
