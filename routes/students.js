// routes/students.js
const express = require('express');
const router = express.Router();

// Middleware to check authentication and admin role
const isAdmin = (req, res, next) => {
  if (req.session.user && req.session.user.role === 'admin') {
    next();
  } else {
    req.flash('error_msg', 'Admin access required');
    res.redirect('/dashboard');
  }
};

// GET students table
router.get('/', isAdmin, (req, res) => {
  // Mock student data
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
    {
      id: '84921',
      name: 'John Smith',
      department: 'Mathematics',
      status: 'Suspended',
      email: 'j.smith@univ.edu',
      gpa: 2.4,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASnyCwXd_lOSqhm2k2WbD-pgkDqb7AL3WDfurcpi3GhYlVsWbpNASQXlx6QubLob7c48CM4G-TDZK5Trs1m_ACRwTDODpFbLfqbEaa65LNVWErFT1WdV83vQqw8ZAEsWfL0DxX_33eYiKVsz3aGT-EV5kScCQQvUZ_-huEjvVGnsQuqDxSu5i9ULNFd-bXHqAFjbXRVxvXDEAWKg52g3ed01DptOOfXgNKpPVsr2qep2kPOGO4D1_O-Js4JG_kyF6xZDC-QQw0EvCX'
    },
    // Add more mock students as needed
  ];
  
  res.render('student-table', {
    title: 'Student Registry - University Portal',
    user: req.session.user,
    students: students,
    totalRecords: 420,
    currentPage: 1,
    totalPages: 60
  });
});

// GET student profile
router.get('/:id', isAdmin, (req, res) => {
  const studentId = req.params.id;
  
  // Mock student profile data
  const student = {
    id: studentId,
    name: 'Alex J. Mercer',
    studentId: 'STU-2023-8942',
    email: 'alex.m@university.edu',
    phone: '+1 (555) 019-2834',
    address: '123 Campus Dr, Tech City, CA 90210',
    dob: 'Oct 12, 2001',
    major: 'Computer Science',
    gpa: 3.8,
    advisor: 'Dr. A. Smith',
    advisorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDN6YRKh2IYx-7FzIouHDBRoCYnAnOm1Yg0QqGDmmUSswRD4LmzW5KelYJW9Pzl7IwHIZ8VjeNtGDYUZmskC9NUuNlGhLSi8SziEDtepBTZiCO8RB7M1DnUFc8wD8LzO9ZOibWxHOCBHqcoP-VqG68iKU8ZyiA4XwdOZYptB196o6UQzybVpwcoRV4vHMu4W4CwUIZ2kRjJ22DZcE-9eOLKMdUZoq7ZCgtze8X8W3VZJb9XnW3n6-kZLBrEoHewRlectTDBxgwHCQVL',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADVJ_MEvfDPVoUgjPANeufGsobvQTKzIeptnrhvJY1fEQCgqpYqgh5fQmPMB3bBmFC77Trm2W-wM2WsmJ6yHbipekM0FeFss6qPvzYEf_otqPSU6vPEA3hAKyAaYB0sP_PSv7LmL-a9Of3PlvcuJbFkumAom7sU9FTlo7EfPd6e_9HkjO-5z7gWfTpOqw2dEgomBAOX9xWi8Hoz9JzEDAQUz6SLpHf-y7pOAYCSeqO2MrRrS3hviWFtkKqe0gd6I5NhtBVOVH7SZSw',
    status: 'Active',
    year: 'Year 3'
  };
  
  res.render('student-profile', {
    title: `${student.name} - Student Profile`,
    user: req.session.user,
    student: student
  });
});

module.exports = router;