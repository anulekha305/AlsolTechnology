







import Task from "../models/taskModel.js";

// GET
export const getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
};

// CREATE
export const createTask = async (req, res) => {
  const task = new Task({
    title: req.body.title,
    status: "pending",
  });

  await task.save();
  res.json(task);
};

// UPDATE (TOGGLE)
export const updateTask = async (req, res) => {
  const { status } = req.body;

  const task = await Task.findById(req.params.id);

  task.status = status;

  await task.save();

  res.json(task);
};

// DELETE
export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
};