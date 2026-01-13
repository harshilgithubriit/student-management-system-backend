import express from "express";
import { auth } from "../Middleware/authentication.js";

const router = express.Router();

// Protected route
router.get("/me", auth, (req, res) => {
  const { id, email, role } = req.user;

  res.status(200).json({
    success: true,
    user: {
      id,
      email,
      role,
    },
  });
});

export default router;
