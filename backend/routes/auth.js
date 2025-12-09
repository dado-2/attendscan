import express from 'express';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config.js';
import mongoose from 'mongoose';
import demoDb from '../demoDb.js';

const router = express.Router();
const isDemoMode = !mongoose.connection || mongoose.connection.readyState !== 1;

// Teacher Login
router.post('/teacher-login', async (req, res) => {
  try {
    const { name, code } = req.body;

    if (!name || !code) {
      return res.status(400).json({ error: 'Name and code are required' });
    }

    // Validate code
    if (code !== 'SAMS2025m3ady') {
      return res.status(401).json({ error: 'Invalid teacher code' });
    }

    let teacher;
    
    if (isDemoMode) {
      // Demo mode - use in-memory database
      teacher = {
        _id: `teacher-${Date.now()}`,
        name,
        code: 'SAMS2025m3ady',
      };
    } else {
      // MongoDB mode
      teacher = await Teacher.findOne({ name });
      if (!teacher) {
        teacher = await Teacher.create({
          name,
          code: 'SAMS2025m3ady',
        });
      }
    }

    const token = jwt.sign(
      { id: teacher._id, name: teacher.name, isTeacher: true },
      jwtSecret,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: teacher._id,
        name: teacher.name,
        year: 'Teacher',
        group: 'Teachers',
        isTeacher: true,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Student Login
router.post('/student-login', async (req, res) => {
  try {
    const { name, year, group } = req.body;

    if (!name || !year || !group) {
      return res.status(400).json({ error: 'Name, year, and group are required' });
    }

    let student;

    if (isDemoMode) {
      // Demo mode - use in-memory database
      student = {
        _id: `student-${Date.now()}`,
        name,
        year,
        group,
      };
    } else {
      // MongoDB mode
      student = await Student.findOne({ name, year, group });
      if (!student) {
        student = await Student.create({
          name,
          year,
          group,
        });
      }
    }

    const token = jwt.sign(
      { id: student._id, name: student.name, isTeacher: false },
      jwtSecret,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: student._id,
        name: student.name,
        year,
        group,
        isTeacher: false,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify Token
router.post('/verify-token', (req, res) => {
  try {
    const token = req.body.token;
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, jwtSecret);
    res.json({ valid: true, user: decoded });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
