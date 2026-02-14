import Counter from "./components/Counter";
import useCounter from "./hooks/useCounter";

function App() {
  const { count, increment, decrement } = useCounter();

  return (
    <div>
      <h1>My Counter App</h1>
      <Counter 
        count={count} 
        increment={increment} 
        decrement={decrement} 
      />
    </div>
  );
}

export default App;
