const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required']
  },
  description: {
    type: String
  },
  durationWeeks: {
    type: Number,
    required: [true, 'Course duration is required'],
    min: [1, 'Course must be at least 1 week long']
  },
  instructor: {
    type: String,
    required: [true, 'Instructor name is required']
  }
});

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Student name is required']
  },
  email: {
    type: String,
    required: [true, 'Email address is required'],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  courses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
    }
  ]
});

const Course = mongoose.model('Course', courseSchema);
const Student = mongoose.model('Student', studentSchema);

module.exports = { Course, Student };
