function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li className="task-item">
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span className={task.completed ? "completed" : ""}>
          {task.text}
        </span>
      </label>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDeleteTask(task.id)}
      >Delete</button>
    </li>
  )
}

export default TaskItem