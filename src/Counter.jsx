import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div
      className={
        count === 0 ? "counter counter--empty" : "counter counter--active"
      }
    >
      <h2>
        {count === 0 ? "No Activites completed" : `activites completed: ${count}`}
      </h2>
      <button onClick={() => setCount((currentCount) => currentCount + 1)}>
        Increment
      </button>
      <button
        onClick={() =>
          setCount((currentCount) => Math.max(0, currentCount - 1))
        }
      >
        Decrement
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;