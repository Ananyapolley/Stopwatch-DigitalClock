import Stopwatch from "./Components/Stopwatch.jsx";
import DigitalClock from "./Components/DigitalClock.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-400 text-white flex flex-col">
      <h1 className="text-5xl font-bold text-center py-6">
        Stopwatch and Digital Clock
      </h1>

      <div className="flex flex-1 items-center justify-center gap-8 p-4">
        <Stopwatch />
        <DigitalClock />
      </div>
    </div>
  );
}

export default App;
