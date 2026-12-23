import { useState } from "react";

function App() {
  const [task, setTask] = useState(""); // Use for track the state of task for entering a new task/todo and edit a task/todo

  const [editId, setEditId] = useState(null); // Use for save the id when user edit the name of the todo

  const [todoList, setTodoList] = useState([{ id: 0, name: "Wake up" }]);
  // Todo List: An array of object that save todo

  const handleGetTask = (task) => {
    setTask(task);
  };

  const handleEditTodo = (id) => {
    const todoName = todoList.find((todo) => todo.id === id)?.name;
    setTask(todoName);
    setEditId(id);
    console.log(todoName, id);
  };

  const handleSubmit = () => {
    if (!task.trim()) return;

    if (editId !== null) {
      setTodoList((prev) => {
        return prev.map((todo) => {
          return todo.id === editId ? { ...todo, name: task } : todo;
        });
      });

      setEditId(null);
      setTask("");
    } else {
      const newTodo = {
        id: crypto.randomUUID(),
        name: task,
      };

      setTodoList((prev) => {
        return [...prev, newTodo];
      });

      setTask("");
    }
  };

  const handleDeleteTodo = (id) => {
    setTodoList((prev) => {
      return prev.filter((todo) => todo.id !== id);
    });
  };

  return (
    <>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          placeholder="Todo"
          onChange={(e) => {
            handleGetTask(e.target.value);
          }}
          value={task}
        ></input>
        <button style={{ cursor: "pointer" }} onClick={handleSubmit}>
          Save todo
        </button>
      </div>

      <div>
        <ul>
          {todoList.map((todo) => {
            return (
              <li
                key={todo.id}
                style={{
                  display: "flex",
                  gap: "8px",
                  marginBottom: "8px",
                }}
              >
                <span>{todo.name}</span>
                <button
                  style={{ cursor: "pointer" }}
                  onClick={() => handleEditTodo(todo.id)}
                >
                  Edit
                </button>
                <button
                  style={{ cursor: "pointer" }}
                  onClick={() => handleDeleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
