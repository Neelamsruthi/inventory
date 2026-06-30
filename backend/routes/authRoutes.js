import express  from "express";
const router = express.Router();

import {
  register,
  login,
  logout,
  getProfile,
  changePassword,
} from "../controllers/authController.js";

import auth from "../middleware/authMiddleware.js";

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", auth, getProfile);
router.put("/change-password", auth, changePassword);

export default router;