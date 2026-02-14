import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from "./Counter";
import Like from "./Like";
import Login from "./Login";

function App() {
  return (
    <div>
      <h1>My First React App 🚀</h1>

      <Counter />
      <Like />
      <Login />
    </div>
  );
}

export default App;