import { useState , useEffect} from 'react'
import TaskInput from "./TaskInput"
import TaskList from "./TaskList"
import FilterButtons from "./FilterButtons"

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const saved = localStorage.getItem("tasks")
    if (saved) {
      setTasks(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {}

  const handleAddTask = (text) => {
    const trimmedText = text.trim()
    if (!trimmedText) return

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: trimmedText,
        completed: false,
        createdAt: new Date(),
      },
    ])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
      ? {...task, completed: !task.completed}
      : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true // all
  })

  const taskCount = filteredTasks.length

  return (
    <div className= "app">
      <h1>Task Manager App!</h1>

      <TaskInput onAddTask={handleAddTask}/>
      <FilterButtons currentFilter={filter} onChangeFilter={setFilter}/>

      <p className="task-count">
        Showing {taskCount} {taskCount === 1 ? "task" : "tasks"}
      </p>

      <TaskList
        tasks={filteredTasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </div>
  )
}

export default App
