const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const DUMMY_STUDENT_ID = 'dummyStudent123';

router.get('/me', async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: DUMMY_STUDENT_ID }).populate('courseId');
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { courseId } = req.body;
    const alreadyEnrolled = await Enrollment.findOne({ courseId, studentId: DUMMY_STUDENT_ID });
    if (alreadyEnrolled) return res.status(400).json({ message: 'Already enrolled' });

    const enrollment = new Enrollment({ courseId, studentId: DUMMY_STUDENT_ID });
    await enrollment.save();
    res.status(201).json(enrollment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
