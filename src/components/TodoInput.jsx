import { useState } from "react";

function TodoInput({ addTodo }) {
  const [input, setInput] = useState("");

  function handleAdd() {
    if (input.trim() === "") return;

    addTodo(input);
    setInput("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoInput;
