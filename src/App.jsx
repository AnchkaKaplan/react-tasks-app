import { useState } from "react"


function App() {
  const [openSection, setOpenSection] = useState(
    {"tasksForm": true,
    "tasks": true,
    "completeTasks": true}
  )

  function toggleButton(section){
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const [tasks, setTasks] = useState([])

  const [sortType, setSortType] = useState("") // date-priority
  const [sortOrder, setSortOrder] = useState("") //asc-desc

  function SortTask(tasks){
    return tasks.slice().sort((a, b) => {
      if (sortType === "priority"){
        const priorityOrder = {High: 1, Medium: 2, Low: 3}
        return sortOrder == "asc" 
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : priorityOrder[b.priority] - priorityOrder[a.priority]
      } else{
        return sortOrder == "asc"
        ? new Date(a.deadline) - new Date(b.deadline)
        : new Date(b.deadline) - new Date(a.deadline)
      }
    })
  }

  function toggleSortOrder(type){
    if (sortType === type){
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else{
      setSortType(type)
      setSortOrder("asc")
    }
  }

  function addTask(task){
    setTasks([...tasks, {...task, completed:false, id: Date.now()}])
  }

  function deleteTask(taskId){
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  function completeTask(taskId){
    setTasks(tasks.map((task) => task.id === taskId ? {...task, completed: true} : task))
  }

  const activeTasks = SortTask(tasks.filter((task) => !task.completed))
  const completedTasks = tasks.filter((task) => task.completed)

  return <div className="app">
    <div className="task-container">
      <h1>Tasks List with Priority</h1>
      <button className={`close-button ${openSection["tasksForm"] ? "open" : ""}`} onClick={() => toggleButton("tasksForm")}>+</button>
      {openSection["tasksForm"] && <TaskForm addTask={addTask}/>}
    </div>

    <div className="task-container">
      <h2>Tasks</h2>
      <button className={`close-button ${openSection["tasks"] ? "open" : ""}`} onClick={() => toggleButton("tasks")}>+</button>
      {openSection["tasks"] && <> <div className="sort-controls">
        <button className={`sort-button ${sortType==="date" ? "active" : ""}`} onClick={()=>toggleSortOrder("date")}>
          By Date {sortType === "date" && (sortOrder === "asc" ? "\u2191" : "\u2193")}
          </button>
        <button className={`sort-button ${sortType==="priority" ? "active" : ""}`} onClick={()=>toggleSortOrder("priority")}>
          By Priority {sortType === "priority" && (sortOrder === "asc" ? "\u2191" : "\u2193")}
          </button>
      </div>
      <TaskList deleteTask={deleteTask} completeTask={completeTask} activeTasks={activeTasks}/></>}
     
    </div>

    <div className="completed-task-container">
      <h2>Completed Tasks</h2>
      <button className={`close-button ${openSection["completeTasks"] ? "open" : ""}`} onClick={() => toggleButton("completeTasks")}>+</button>
      {openSection["completeTasks"] && <CompletedTaskList completedTasks={completedTasks} deleteTask={deleteTask}/>}
    </div>

    <Footer />
  </div>
}


function TaskForm({ addTask }){
  const [title, setTitle] = useState("")
  const [priority, setPriority] = useState("Low")
  const [deadline, setDeadline] = useState("")

  function submitForm(e){
    e.preventDefault()
    if (title.trim && deadline){
      addTask({title, priority, deadline})
      console.log("ok");
      setTitle("")
      setPriority("Low")
      setDeadline("")
    }
  }

  return <form className="task-form" onSubmit={submitForm}>
    <input type="text" placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)}/>
    <select value={priority} onChange={(e) => setPriority(e.target.value)}>
      <option value="Low">Low</option>
      <option value="Medium">Medium</option>
      <option value="High">High</option>
    </select>
    <input type="datetime-local" required value={deadline} onChange={(e) => setDeadline(e.target.value)}/>
    <button type="submit">Add Task</button>
  </form>
}

function TaskList({activeTasks, deleteTask, completeTask}){
  return <ul className="task-list">
    {activeTasks.map((task) => <TaskItem deleteTask={deleteTask} completeTask={completeTask} task={task}/>) }
    </ul>
}

function CompletedTaskList({completedTasks, deleteTask}){
  return (
    <ul className="completed-task-list">
      {completedTasks.map((task) => <TaskItem deleteTask={deleteTask} task={task}/>)}
    </ul>
  )
}

function TaskItem({ task, deleteTask, completeTask }){
  return (
    <li className={`task-item ${task.priority.toLowerCase()}`}>
      <div className="task-info">
        <div>
         {task.title} <strong>{task.priority}</strong>
        </div>
        <div className="task-deadline">
          Due: {new Date(task.deadline).toLocaleString()}
        </div>
      </div>
      <div className="task-buttons">
        {task.completed === true ? null : (<><button className="complete-button" onClick={()=>completeTask(task.id)}>Complete</button></>)}
        <button className="delete-button" onClick={()=>deleteTask(task.id)}>Delete</button>
      </div>
    </li>
  )
}

function Footer(){
  return <footer className="footer">
    <p>Technologies used: React, JSX, HTML, CSS</p>
  </footer>
}
export default App;
