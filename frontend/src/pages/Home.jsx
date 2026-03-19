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

  // Load tasks from backend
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

  // Add task
  const addTask = async (title) => {
    try {
      await createTask({ title });
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Toggle status
  const toggleTask = async (id) => {
    try {
      await updateTask(id);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete task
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