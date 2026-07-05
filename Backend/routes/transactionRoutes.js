import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  addTransaction,
  getTransactions,
} from "../controllers/transaction.controller.js";

const router = express.Router();

router.post("/", protect, addTransaction);
router.get("/", protect, getTransactions);

export default router;