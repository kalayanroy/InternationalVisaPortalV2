import { useState } from "react";

export default function HomeTest() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Button clicked!");
    setCount(count + 1);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Test Page</h1>
      <p className="text-xl text-gray-600 mb-8">
        This is a simple test page to check if the application is working.
      </p>
      <div className="space-y-4">
        <p className="text-lg">Counter: {count}</p>
        <button 
          onClick={handleClick}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Click me ({count})
        </button>
        <button 
          onClick={() => alert("Alert test!")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded ml-4"
        >
          Alert Test
        </button>
      </div>
    </div>
  );
}