import { useState } from "react";
import API from "../services/taskApi";

function TaskForm() {

  const [task, setTask] = useState({
    title: "",
    description: ""
  });

  const handleChange = (e) => {

    setTask({
      ...task,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post("/", task);

      alert("Task Added Successfully");

      setTask({
        title: "",
        description: ""
      });

    } catch (error) {

      console.log(error);

      alert("Failed to Add Task");
    }
  };

  return (

    <div>

      <h2>Add Task</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Task Description"
          value={task.description}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Task
        </button>

      </form>

    </div>

  );
}

export default TaskForm;