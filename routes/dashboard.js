// routes/dashboard.js
const express = require('express');
const router = express.Router();

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    req.flash('error_msg', 'Please login to access the dashboard');
    res.redirect('/login');
  }
};

// GET dashboard
router.get('/', isAuthenticated, (req, res) => {
  // Mock dashboard data
  const dashboardData = {
    stats: {
      totalStudents: 1240,
      activeStaff: 85,
      systemLoad: 24,
      pendingRequests: 12
    },
    recentActivity: [
      { id: 1, user: 'Student #40292', action: 'updated profile', time: '2m ago', type: 'profile' },
      { id: 2, user: 'System', action: 'database backup completed', time: '1h ago', type: 'system' },
      { id: 3, user: 'Faculty', action: 'registration pending', time: '3h ago', type: 'registration' },
      { id: 4, user: 'System', action: 'maintenance scheduled', time: '5h ago', type: 'system' }
    ]
  };
  
  res.render('dashboard', {
    title: 'Dashboard - University Portal',
    user: req.session.user,
    dashboard: dashboardData
  });
});

module.exports = router;