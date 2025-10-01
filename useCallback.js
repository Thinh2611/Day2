import { useState, useCallback } from "react";

function Button({ onClick, children }) {
  console.log("Render Button:", children);
  return <button onClick={onClick}>{children}</button>;
}

function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // Nếu không dùng useCallback → mỗi lần render, handleClick là 1 hàm mới
  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h2>Ví dụ useCallback</h2>
      <p>Count: {count}</p>
      <Button onClick={handleClick}>Tăng Count</Button>

      <p>Other: {other}</p>
      <button onClick={() => setOther(other + 1)}>Tăng Other</button>
    </div>
  );
}

export default UseCallbackExample;
