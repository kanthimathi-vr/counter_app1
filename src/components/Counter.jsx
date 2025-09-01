import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increase = () => setCount(prev => prev + 1);
  const decrease = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="bg-white shadow-md rounded-lg p-8 text-center max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">🧮 Counter App</h2>
      <div className="text-6xl font-extrabold text-blue-600 mb-6">{count}</div>
      <div className="flex justify-center gap-4">
        <button
          onClick={decrease}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          – Decrease
        </button>
        <button
          onClick={reset}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          🔁 Reset
        </button>
        <button
          onClick={increase}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          + Increase
        </button>
      </div>
    </div>
  );
};

export default Counter;
