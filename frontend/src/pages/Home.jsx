
import { useEffect, useState } from "react";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/api";

function Home() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (title) => {
    try {
      await createTask({ title });
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };


  const toggleTask = async (id) => {
    try {
      const task = tasks.find((t) => t._id === id);

      const newStatus =
        task.status === "pending" ? "done" : "pending";

      await updateTask(id, { status: newStatus });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="app-container">
      <h1>✨ Task Tracker</h1>

      <TaskInput addTask={addTask} />

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={handleDelete}
      />
    </div>
  );
}

export default Home;