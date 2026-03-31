import { useState } from "react";

export default function StateChange() {
  const [inputValue, setInputValue] = useState("");
  //   const value = useRef();

  function handleValue(e) {
    setInputValue(e.target.value);
    console.log(e.target);
  }
  return (
    <div>
      <input type="text" onChange={handleValue} />
      <p>{inputValue}</p>
      <button onClick={}>OK</button>
    </div>
  );
}
