import "./App.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo } from "./todoSlice.js";

function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  function handleAdd() {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  }

  function handleDelete(id) {
    dispatch(deleteTodo(id));
  }

  return (
    <>
      <div>
        <h1>toDo</h1>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="write text" />
        <button onClick={handleAdd}>add</button>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}
              <br />
              <button onClick={() => handleDelete(todo.id)}>delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
