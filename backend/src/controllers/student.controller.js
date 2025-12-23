const Student = require("../models/Student");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.getAllStudents = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const total = await Student.countDocuments();

    const students = await Student.find()
      .skip(skip)
      .limit(limit)
      .sort({ enrollmentDate: -1 });

    res.status(200).json({
      students,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error("GET STUDENTS ERROR:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add new student
exports.addStudent = async (req, res) => {
  try {
    const { name, email, course, password } = req.body;

    // 🔴 CHECK IF USER ALREADY EXISTS
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

    const student = await Student.create({
      userId: user._id,
      name,
      email,
      course,
    });

    res.status(201).json(student);
  } catch (error) {
    console.error("ADD STUDENT ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update student
exports.updateStudent = async (req, res) => {
  const { id } = req.params;

  const student = await Student.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  res.json(student);
};

// Delete student
exports.deleteStudent = async (req, res) => {
  const { id } = req.params;

  const student = await Student.findById(id);
  if (!student) return res.status(404).json({ message: "Not found" });

  await User.findByIdAndDelete(student.userId);
  await Student.findByIdAndDelete(id);

  res.json({ message: "Student deleted" });
};


// ================= STUDENT =================

// Get logged-in student's profile
exports.getMyProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update logged-in student's profile
exports.updateMyProfile = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { userId: req.user.id },
      req.body,
      { new: true }
    );
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

