import useCLock from "../hooks/useClock";

export default function Clock() {
  const time = useCLock();
  return (
    <div>
      <h2>{time}</h2>
    </div>
  );
}
