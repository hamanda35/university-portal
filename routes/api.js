// routes/api.js
const express = require('express');
const router = express.Router();

// Mock student data for API
const students = [
  { id: '84920', name: 'Jane Doe', department: 'Comp Sci', status: 'Active', email: 'jane.d@univ.edu', gpa: 3.8 },
  { id: '84921', name: 'John Smith', department: 'Mathematics', status: 'Suspended', email: 'j.smith@univ.edu', gpa: 2.4 },
  { id: '84922', name: 'Sarah Connor', department: 'Physics', status: 'Active', email: 's.connor@univ.edu', gpa: 4.0 },
  { id: '84923', name: 'Alex Murphy', department: 'Criminology', status: 'Probation', email: 'a.murphy@univ.edu', gpa: 2.9 },
  { id: '84924', name: 'Tim Cook', department: 'Business', status: 'Active', email: 't.cook@univ.edu', gpa: 3.5 },
  { id: '84925', name: 'Emily Blunt', department: 'Drama', status: 'Active', email: 'e.blunt@univ.edu', gpa: 3.9 },
  { id: '84926', name: 'Lisa Ray', department: 'Chemistry', status: 'Inactive', email: 'l.ray@univ.edu', gpa: null }
];

// GET all students
router.get('/students', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || '';
  const department = req.query.department || '';
  const status = req.query.status || '';
  
  // Filter students
  let filteredStudents = [...students];
  
  if (search) {
    filteredStudents = filteredStudents.filter(student =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.id.includes(search)
    );
  }
  
  if (department) {
    filteredStudents = filteredStudents.filter(student =>
      student.department === department
    );
  }
  
  if (status) {
    filteredStudents = filteredStudents.filter(student =>
      student.status === status
    );
  }
  
  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedStudents = filteredStudents.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: paginatedStudents,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(filteredStudents.length / limit),
      totalItems: filteredStudents.length,
      itemsPerPage: limit
    }
  });
});

// GET dashboard stats
router.get('/dashboard/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalStudents: 1240,
      activeStaff: 85,
      systemLoad: 24,
      pendingRequests: 12,
      recentRegistrations: 8,
      databaseSize: '2.4 GB',
      uptime: '99.8%'
    }
  });
});

// GET single student
router.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  
  if (student) {
    res.json({
      success: true,
      data: student
    });
  } else {
    res.status(404).json({
      success: false,
      error: 'Student not found'
    });
  }
});

module.exports = router;