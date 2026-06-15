import { useEffect, useState } from "react";
import axios from "axios";

function Tasks() {

  const [tasks, setTasks] = useState([]);

  const [task, setTask] = useState({
    title: "",
    description: ""
  });

  const fetchTasks = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/tasks"
    );

    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async () => {

    await axios.post(
      "http://localhost:5000/api/tasks",
      task
    );

    setTask({
      title: "",
      description: ""
    });

    fetchTasks();
  };

  return (
    <div>

      <h1>Tasks</h1>

      <input
        placeholder="Task Title"
        value={task.title}
        onChange={(e) =>
          setTask({
            ...task,
            title: e.target.value
          })
        }
      />

      <br /><br />

      <input
        placeholder="Description"
        value={task.description}
        onChange={(e) =>
          setTask({
            ...task,
            description: e.target.value
          })
        }
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Task
      </button>

      <hr />

      {tasks.map((t) => (
        <div key={t._id}>
          <h3>{t.title}</h3>
          <p>{t.description}</p>
          <p>{t.status}</p>
        </div>
      ))}

    </div>
  );
}

export default Tasks;