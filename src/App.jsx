import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  return (
    <div>
      <input
        name="name"
        placeholder="Enter username"
        onChange={handleChange}
      />

      <input
        name="password"
        placeholder="Enter email"
        onChange={handleChange}
      />

      <h3>{form.name} - {form.email}</h3>
    </div>
  );
}
 
export default App;