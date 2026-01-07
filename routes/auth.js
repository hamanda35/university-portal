// routes/auth.js
const express = require('express');
const router = express.Router();

// GET login page
router.get('/login', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  res.render('login', { 
    title: 'Login - University Portal',
    error: null 
  });
});

// POST login form
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication (Replace with database query)
  const users = [
    { email: 'admin@university.edu', password: 'admin123', name: 'Admin User', role: 'admin' },
    { email: 'student@university.edu', password: 'student123', name: 'Student User', role: 'student' }
  ];
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Store user in session
    req.session.user = {
      id: 1,
      email: user.email,
      name: user.name,
      role: user.role
    };
    
    req.flash('success_msg', `Welcome back, ${user.name}!`);
    res.redirect('/dashboard');
  } else {
    res.render('login', { 
      title: 'Login - University Portal',
      error: 'Invalid email or password' 
    });
  }
});

// GET register page
router.get('/register', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  res.render('register', { 
    title: 'Register - University Portal',
    error: null 
  });
});

// POST register form
router.post('/register', (req, res) => {
  const { fullname, email, password, confirmPassword, role } = req.body;
  
  // Validation
  if (!fullname || !email || !password || !confirmPassword || !role) {
    return res.render('register', {
      title: 'Register - University Portal',
      error: 'All fields are required'
    });
  }
  
  if (password !== confirmPassword) {
    return res.render('register', {
      title: 'Register - University Portal',
      error: 'Passwords do not match'
    });
  }
  
  if (password.length < 6) {
    return res.render('register', {
      title: 'Register - University Portal',
      error: 'Password must be at least 6 characters'
    });
  }
  
  // Mock registration (Replace with database insertion)
  req.flash('success_msg', 'Registration successful! Please login.');
  res.redirect('/login');
});

// GET logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.redirect('/login');
  });
});

module.exports = router;