import { useRef } from "react";

export default function Focus() {
  const focusInput = useRef();

  function handleFocusInput() {
    focusInput.current.focus();
    console.log(focusInput.current);
  }

  return (
    <div>
      <input type="text" ref={focusInput} />
      <button onClick={handleFocusInput}>Focus input</button>
    </div>
  );
}
