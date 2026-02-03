import { useEffect, useRef, useState } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (isRunning) return;

    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 rounded-2xl bg-pink-600 text-white w-80 shadow-lg">
      <h1 className="text-2xl font-semibold">Stopwatch</h1>

      <div className="text-4xl font-mono tracking-wider">{formatTime()}</div>

      <div className="flex gap-4">
        <button
          onClick={start}
          className="px-4 py-2 rounded-lg bg-green-900 hover:bg-green-700 transition disabled:opacity-50"
          disabled={isRunning}
        >
          Start
        </button>

        <button
          onClick={stop}
          className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-600 transition"
        >
          Stop
        </button>

        <button
          onClick={reset}
          className="px-4 py-2 rounded-lg bg-gray-900 hover:bg-gray-700 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
