import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  // state to store all todos
  const [todos, setTodos] = useState([]);

  // function to add todo
  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([...todos, newTodo]);
  }

  // delete todo
  function deleteTodo(id) {
    const updated = todos.filter(todo => todo.id !== id);
    setTodos(updated);
  }

  // toggle complete
  function toggleTodo(id) {
    const updated = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });

    setTodos(updated);
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>My Todo App</h1>

      <TodoInput addTodo={addTodo} />

      <TodoList 
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;
