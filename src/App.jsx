import "./App.css";
import studyPlans from "./studyPlans.json";

function App() {
  return (
    <>
      <div className="flex justify-center min-h-dvh items-center">
        <div className=" grid grid-cols-1 md:grid-cols-3 gap-4 py-10 sm:px-5">
          {studyPlans.map((item) => (
            <div
              key={item.id}
              className="border-2 border-blue-600 min-h-70 bg-blue-100 py-5 flex flex-col items-center justify-center gap-5 rounded-2xl sm:min-w-40 sm:min-h-50 px-5 hover:bg-gray-400 hover:border-gray-800"
            >
              <p className="text-3xl text-center">{item.title}</p>
              <p className="text-2xl">{item.subject}</p>
              <p className="text-2xl">{item.duration}</p>

              <p
                className={`border-2 rounded-full w-10 h-10 ${
                  item.priority === "High"
                    ? "bg-red-500"
                    : item.priority === "Medium"
                    ? "bg-orange-400"
                    : "bg-green-500"
                }`}
              ></p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
