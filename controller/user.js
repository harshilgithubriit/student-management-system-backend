import User from "../models/User.js";
import Course from "../models/Course.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// =======================
// USER SIGNUP
// =======================
export const signup = async (req, res) => {
  try {
    const { name, email, password, section, branch, year, rollNo, role } = req.body;

    if (!name || !email || !password || !section || !branch || !year || !rollNo || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      section,
      branch,
      year,
      rollNo,
      role,
    });

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// =======================
// USER LOGIN
// =======================
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Email, password and role are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (existingUser.role !== role) {
      return res.status(403).json({
        success: false,
        message: "Role mismatch",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const payload = {
      id: existingUser._id,
      email: existingUser.email,
      role: existingUser.role,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "3h",
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// =======================
// ROLE MIDDLEWARES
// =======================
export const isStudent = (req, res, next) => {
  if (req.user.role !== "Student") {
    return res.status(403).json({
      success: false,
      message: "Access denied: Student only",
    });
  }
  next();
};

export const isAdmin = (req, res, next) => {
  if (req.user.role !== "Admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied: Admin only",
    });
  }
  next();
};

// =======================
// ENROLL STUDENT IN COURSE
// =======================
export const enrollStudent = async (req, res) => {
  try {
    const { courseid, studentid } = req.params;

    const course = await Course.findById(courseid);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    if (course.students.includes(studentid)) {
      return res.status(409).json({
        success: false,
        message: "Student already enrolled",
      });
    }

    course.students.push(studentid);
    await course.save();

    res.status(200).json({
      success: true,
      message: "Student enrolled successfully",
    });
  } catch (error) {
    console.error("Enroll error:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
