import { useEffect, useState } from "react";

function formatDate(date) {
  if (!date) return "";
  const hours = `0${date.getHours()}`.slice(-2);
  const minutes = `0${date.getMinutes()}`.slice(-2);
  const seconds = `0${date.getSeconds()}`.slice(-2);
  return `${hours} : ${minutes} : ${seconds}`;
}

export default function useCLock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      const newTime = formatDate(now);
      setTime(newTime);
    }, 1000);
    return () => {
      clearInterval(clockInterval);
    };
  });

  return time;
}
