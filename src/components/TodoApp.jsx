import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  function addTodo(e) {
    e.preventDefault();
    setTodos([...todos, text]);
    setText("");
  }
  
  function removeTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }


  return (
    <div className="Todos">
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={e => setText(e.target.value) }
        />
        <button className="todoBtn">Add</button>
      </form>

      <ul className="todoList">
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => removeTodo(index)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;