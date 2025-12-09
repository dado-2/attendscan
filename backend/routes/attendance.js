import express from 'express';
import QRCode from '../models/QRCode.js';
import Attendance from '../models/Attendance.js';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '../config.js';
import mongoose from 'mongoose';
import demoDb from '../demoDb.js';

const router = express.Router();
const isDemoMode = !mongoose.connection || mongoose.connection.readyState !== 1;

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Generate QR Code (Teacher only)
router.post('/generate-qr', verifyToken, async (req, res) => {
  try {
    if (!req.user.isTeacher) {
      return res.status(403).json({ error: 'Only teachers can generate QR codes' });
    }

    const { subject } = req.body;
    if (!subject) {
      return res.status(400).json({ error: 'Subject is required' });
    }

    const qrCodeId = `qr-${Date.now()}`;
    const qrData = JSON.stringify({
      qrCodeId,
      teacherId: req.user.id,
      teacherName: req.user.name,
      subject,
      timestamp: new Date(),
    });

    if (isDemoMode) {
      // Demo mode
      demoDb.qrcodes.set(qrCodeId, {
        _id: qrCodeId,
        teacherId: req.user.id,
        subject,
        qrData,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        isActive: true,
        scannedCount: 0,
      });
    } else {
      // MongoDB mode
      const qrCode = await QRCode.create({
        teacherId: req.user.id,
        subject,
        qrData,
      });
      return res.json({
        _id: qrCode._id,
        subject: qrCode.subject,
        qrData: qrCode.qrData,
        expiresAt: qrCode.expiresAt,
      });
    }

    res.json({
      _id: qrCodeId,
      subject,
      qrData,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Scan QR Code (Student only)
router.post('/scan-qr', verifyToken, async (req, res) => {
  try {
    if (req.user.isTeacher) {
      return res.status(403).json({ error: 'Students can only scan QR codes' });
    }

    const { qrData } = req.body;
    if (!qrData) {
      return res.status(400).json({ error: 'QR data is required' });
    }

    let parsedQR;
    try {
      parsedQR = JSON.parse(qrData);
    } catch {
      return res.status(400).json({ error: 'Invalid QR code format' });
    }

    if (isDemoMode) {
      // Demo mode - store in memory
      const attendanceId = `att-${Date.now()}`;
      const attendance = {
        _id: attendanceId,
        studentId: req.user.id,
        studentName: req.user.name,
        teacherId: parsedQR.teacherId,
        teacherName: parsedQR.teacherName,
        subject: parsedQR.subject,
        scannedAt: new Date(),
        status: 'present',
      };

      demoDb.attendance.push(attendance);

      return res.json({
        success: true,
        message: `Attendance marked for ${parsedQR.subject}`,
        attendance: {
          _id: attendanceId,
          subject: parsedQR.subject,
          scannedAt: new Date(),
          status: 'present',
        },
      });
    }

    // MongoDB mode
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await Attendance.findOne({
      studentId: req.user.id,
      teacherId: parsedQR.teacherId,
      subject: parsedQR.subject,
      scannedAt: { $gte: today },
    });

    if (existingAttendance) {
      return res.status(400).json({ error: 'Attendance already marked for this subject today' });
    }

    const attendance = await Attendance.create({
      studentId: req.user.id,
      teacherId: parsedQR.teacherId,
      subject: parsedQR.subject,
      status: 'present',
    });

    res.json({
      success: true,
      message: `Attendance marked for ${parsedQR.subject}`,
      attendance: {
        _id: attendance._id,
        subject: attendance.subject,
        scannedAt: attendance.scannedAt,
        status: attendance.status,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Attendance Logs (both teacher and student)
router.get('/logs', verifyToken, async (req, res) => {
  try {
    if (isDemoMode) {
      // Demo mode
      let logs;
      if (req.user.isTeacher) {
        logs = demoDb.attendance.filter(a => a.teacherId === req.user.id);
      } else {
        logs = demoDb.attendance.filter(a => a.studentId === req.user.id);
      }
      return res.json(logs.reverse());
    }

    // MongoDB mode
    let logs;

    if (req.user.isTeacher) {
      logs = await Attendance.find({ teacherId: req.user.id })
        .populate('studentId', 'name year group')
        .sort({ scannedAt: -1 });
    } else {
      logs = await Attendance.find({ studentId: req.user.id })
        .populate('teacherId', 'name')
        .sort({ scannedAt: -1 });
    }

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
