// Truy cập DOM element

// import { useRef } from "react";

// function InputFocusExample() {
//   const inputRef = useRef(null);

//   const handleFocus = () => {
//     inputRef.current.focus(); // focus vào ô input
//   };

//   return (
//     <div>
//       <h2>useRef DOM Example</h2>
//       <input ref={inputRef} type="text" placeholder="Nhập gì đó..." />
//       <button onClick={handleFocus}>Focus vào input</button>
//     </div>
//   );
// }

// export default InputFocusExample;


//lưu với giá trị trước đó//
// import { useState, useEffect, useRef } from "react";

// function PreviousValueExample() {
//   const [count, setCount] = useState(0);
//   const prevCount = useRef(0);

//   useEffect(() => {
//     prevCount.current = count; // cập nhật giá trị trước đó
//   }, [count]);

//   return (
//     <div>
//       <h2>useRef Previous Value</h2>
//       <p>Count hiện tại: {count}</p>
//       <p>Count trước đó: {prevCount.current}</p>
//       <button onClick={() => setCount(count + 1)}>Tăng</button>
//     </div>
//   );
// }

// export default PreviousValueExample;

