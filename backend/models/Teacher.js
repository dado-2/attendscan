import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const teacherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
    },
    code: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      default: 'General',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Hash code before saving
teacherSchema.pre('save', async function (next) {
  if (!this.isModified('code')) return next();
  this.code = await bcryptjs.hash(this.code, 10);
  next();
});

// Method to compare codes
teacherSchema.methods.compareCode = async function (code) {
  return await bcryptjs.compare(code, this.code);
};

const Teacher = mongoose.model('Teacher', teacherSchema);
export default Teacher;
