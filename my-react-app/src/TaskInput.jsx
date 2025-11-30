import { useState } from "react";

function TaskInput({ onAddTask }) {
  const [text, setText] = useState("")

  const handleChange = (event) => {
    setText(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onAddTask(text)
    setText("")
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={handleChange}
      />
      <button type="submit">ADD</button>
    </form>
  )
}

export default TaskInput