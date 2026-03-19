import { useState } from "react";

function TaskInput({ addTask }) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title.trim()) {
      alert("Task cannot be empty");
      return;
    }

    addTask(title);
    setTitle("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TaskInput;