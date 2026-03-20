



function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li className="task-item">
      <div>
        <span
          className={`task-title ${task.status === "done" ? "done" : ""}`}
        >
          {task.title}
        </span>

        <div style={{ fontSize: "12px", marginTop: "4px" }}>
          Status:{" "}
          <span
            style={{
              color: task.status === "done" ? "green" : "orange",
              fontWeight: "500",
            }}
          >
            {task.status}
          </span>
        </div>
      </div>

      <div className="buttons">
        <button
          className="toggle-btn"
          onClick={() => toggleTask(task._id)}
        >
          {task.status === "pending" ? "Mark Done" : "Mark Pending"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task._id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;