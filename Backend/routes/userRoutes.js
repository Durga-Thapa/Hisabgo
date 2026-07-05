import express from "express";

import {
  createUser,
  loginUser,
  updateUser,
  changePassword,
  deleteUser,
  getUsers,
} from "../Controller/userController.js";
import { protect } from "../middleWare/middleware.js";


const router = express.Router();

// Register User
router.post("/register", createUser);

// Login User
router.post("/login", loginUser);

// Get All Users
router.get("/", protect, getUsers);

// Update User
router.put("/:id", protect, updateUser);

// Change Password
router.put("/change-password", protect, changePassword);

// Delete User
router.delete("/:id", protect, deleteUser);

export default router;