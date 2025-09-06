import { useLocalStorage } from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text };
    setTasks([...tasks, newTask]);
  };

  const editTask = (id) => {
    const newText = prompt("Edit task:");
    if (newText) {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="main">
      <h1 className="title">📝 Task Manager</h1>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onEdit={editTask} onDelete={deleteTask} />
      <ThemeToggle />
    </div>
  );
}

export default App;
