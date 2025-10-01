import { useState, useMemo } from "react";

function UseMemoExample() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Hàm tính toán nặng (giả lập)
  const expensiveCalculation = (num) => {
    console.log("Đang tính toán nặng...");
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += num;
    }
    return result;
  };

  // useMemo chỉ tính lại khi count thay đổi
  const memoizedValue = useMemo(() => expensiveCalculation(count), [count]);

  return (
    <div>
      <h2>Ví dụ useMemo</h2>
      <p>Kết quả tính toán: {memoizedValue}</p>
      <button onClick={() => setCount(count + 1)}>Tăng count</button>
      <br />
      <input
        type="text"
        placeholder="Nhập text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Text nhập: {text}</p>
    </div>
  );
}

export default UseMemoExample;
