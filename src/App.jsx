import "./App.css";
import studyPlans from "./studyPlans.json";
import { useState } from "react";

function App() {
  const [filter, setFilter] = useState("All");

  const filteredPlans =
    filter === "All"
      ? studyPlans
      : studyPlans.filter((item) => item.priority === filter);

  return (
    <div className="flex justify-center min-h-dvh items-center">
      <div className="w-full max-w-6xl px-5 py-10">
        <div className="flex justify-end mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border px-4 py-2 rounded-lg outline-none"
          >
            <option value="All">All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredPlans.map((item) => (
            <div
              key={item.id}
              className="border-2 border-blue-600 bg-blue-100 py-5 px-5
                         flex flex-col items-center gap-5 rounded-2xl
                         hover:bg-gray-400 hover:border-gray-800 transition"
            >
              <p className="text-3xl text-center">{item.title}</p>
              <p className="text-2xl">{item.subject}</p>
              <p className="text-xl">{item.duration}</p>

              <p
                className={`border-2 rounded-full w-10 h-10
                  ${
                    item.priority === "High"
                      ? "bg-red-500"
                      : item.priority === "Medium"
                      ? "bg-orange-400"
                      : "bg-green-500"
                  }
                `}
              ></p>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>

              <p className="text-sm">{item.progress}% Complete</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
