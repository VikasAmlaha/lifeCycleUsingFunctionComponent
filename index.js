import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Start interval when component mounts
    const timer = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    // Cleanup: stop interval when component unmounts
    return () => clearInterval(timer);
  }, []); // [] ensures effect runs only once (like componentDidMount)

  useEffect(() => {
    console.log("Count updated:", count);
  }, [count]); // Runs whenever count changes (like componentDidUpdate)

  return <div>Count: {count}</div>;
}

ReactDOM.render(<Counter />, document.getElementById("root"));
