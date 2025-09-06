import { useEffect, useState } from "react";

const TaskItem = ({ task, onEdit, onDelete }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div className="task-item">
      <span className="task-text">{task.text}</span>
      <span className="task-timer">{seconds}s</span>
      <button onClick={() => onEdit(task.id)} className="btn-edit">✏️</button>
      <button onClick={() => onDelete(task.id)} className="btn-delete">🗑️</button>
    </div>
  );
};

export default TaskItem;
