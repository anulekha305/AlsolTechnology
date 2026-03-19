import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

// Routes
router.post("/", createTask);      // Add task
router.get("/", getTasks);         // Get all tasks
router.put("/:id", updateTask);    // Update status
router.delete("/:id", deleteTask); // Delete task

export default router;