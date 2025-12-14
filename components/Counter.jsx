// A simple counter component
// It uses useState to update and set the count
// It also uses conditional rendering in order to display a message when the count is zero
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1 className="text-2xl text-black font-bold mb-4">Counter</h1>

      <p className="text-lg text-black mb-2">Current Count: {count}</p>

      {count === 0 && <p className="text-blue-700 mb-2">Count is zero</p>}

      <div className="flex gap-4">
        <button
          className="bg-green-700 text-white px-4 py-2"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>

        <button
          className="bg-red-700 text-white px-4 py-2"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>

        <button
          className="bg-black text-white px-4 py-2"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
