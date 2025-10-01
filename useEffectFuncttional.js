import { useState, useEffect } from "react";

function CounterFunctional() {
  const [count, setCount] = useState(0);

  // useEffect thay cho componentDidMount + componentDidUpdate
  useEffect(() => {
    console.log(`Count đã thay đổi: ${count}`);
  }, [count]);

  return (
    <div>
      <h2>Functional Component</h2>
      <p>Giá trị count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tăng</button>
    </div>
  );
}

export default CounterFunctional;
