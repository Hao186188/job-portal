// backend/models/Job.js
import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Vui lòng nhập tiêu đề công việc'],
    trim: true,
    maxlength: [100, 'Tiêu đề không được vượt quá 100 ký tự']
  },
  company: {
    type: String,
    required: [true, 'Vui lòng nhập tên công ty'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Vui lòng nhập địa điểm'],
    trim: true
  },
  type: {
    type: String,
    enum: ['full-time', 'part-time', 'remote', 'freelance'],
    default: 'full-time'
  },
  salary: {
    type: String,
    required: [true, 'Vui lòng nhập mức lương']
  },
  description: {
    type: String,
    required: [true, 'Vui lòng nhập mô tả công việc']
  },
  requirements: {
    type: [String],
    default: []
  },
  skills: {
    type: [String],
    default: []
  },
  employer: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    default: () => new Date(+new Date() + 30 * 24 * 60 * 60 * 1000) // 30 days
  }
});

export default mongoose.model('Job', jobSchema);