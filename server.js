const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // Set to true in production with HTTPS
}));

app.use(flash());

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Flash messages middleware
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.error = req.flash('error');
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/dashboard', (req, res) => {
  // Check if user is authenticated
  if (!req.session.user) {
    req.flash('error_msg', 'Please login first');
    return res.redirect('/login');
  }
  res.render('dashboard', { user: req.session.user });
});

app.get('/students', (req, res) => {
  if (!req.session.user) {
    req.flash('error_msg', 'Please login first');
    return res.redirect('/login');
  }
  res.render('student-table', { user: req.session.user });
});

app.get('/student/:id', (req, res) => {
  if (!req.session.user) {
    req.flash('error_msg', 'Please login first');
    return res.redirect('/login');
  }
  res.render('student-profile', { 
    user: req.session.user,
    studentId: req.params.id
  });
});

// Mock authentication route (replace with real authentication)
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication logic
  if (email && password) {
    // Store user in session
    req.session.user = {
      id: 1,
      email: email,
      name: 'Admin User',
      role: 'admin'
    };
    req.flash('success_msg', 'Login successful!');
    res.redirect('/dashboard');
  } else {
    req.flash('error_msg', 'Invalid credentials');
    res.redirect('/login');
  }
});

app.post('/register', (req, res) => {
  const { fullname, email, password, role } = req.body;
  
  // Mock registration logic
  if (fullname && email && password && role) {
    req.flash('success_msg', 'Registration successful! Please login.');
    res.redirect('/login');
  } else {
    req.flash('error_msg', 'Please fill all fields');
    res.redirect('/register');
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

// API endpoints (mock data)
app.get('/api/students', (req, res) => {
  const students = [
    {
      id: '84920',
      name: 'Jane Doe',
      department: 'Comp Sci',
      status: 'Active',
      email: 'jane.d@univ.edu',
      gpa: 3.8,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfj4m2K8ptXmStEFPZKnKkUMv3eVp0RRxmrIDftMO3Hiq61ubP8oNab84Pjy_9BSJ0yTn_2rL0nAgYrXG0iVGyAoLdyjNleoSBDd-niP7NArTYWcykoh2tXoSuZnYybt-V3cNc3dMfzk9yMNlVSZbHw-chkjlKnFtUXUaFinBGC130Q5qE5luUQB83GNcfGAmMCe6kj_bQhTOOERk3mWyaAJGVXf8h8q7IAWSi7JCs0sR1GFsa8zSDb_WSAHEQxQBXbyRfzI_Qp-Ov'
    },
    // Add more mock data as needed
  ];
  res.json(students);
});

app.get('/api/dashboard/stats', (req, res) => {
  const stats = {
    totalStudents: 1240,
    activeStaff: 85,
    systemLoad: 24,
    pendingRequests: 12
  };
  res.json(stats);
});

// Error handling middleware
app.use((req, res) => {
  res.status(404).render('404');
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('500');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});