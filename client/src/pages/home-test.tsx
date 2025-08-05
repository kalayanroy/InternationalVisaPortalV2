import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function HomeTest() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Test Page</h1>
      <p className="text-xl text-gray-600 mb-8">
        This is a simple test page to check if the application is working.
      </p>
      <div className="space-y-4">
        <p className="text-lg">Counter: {count}</p>
        <Button onClick={() => setCount(count + 1)}>
          Click me ({count})
        </Button>
      </div>
    </div>
  );
}