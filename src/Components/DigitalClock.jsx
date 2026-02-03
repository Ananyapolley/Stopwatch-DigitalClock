import { useEffect, useState } from "react";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    return `${hours.toString().padStart(2, "0")}:${minutes}:${seconds} ${period}`;
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4 rounded-2xl bg-purple-900 text-white w-80 shadow-lg">
      <h1 className="text-xl font-semibold">Digital Clock</h1>

      <div className="text-4xl font-mono tracking-widest">{formatTime()}</div>
    </div>
  );
};

export default DigitalClock;
