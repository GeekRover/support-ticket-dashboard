import { Suspense, use, useState } from "react";
import Data from "./Data";
import TaskCard from "./TaskCard";
import ResolveCard from "./ResolveCard";

const ticketPromise = fetch("/data/tickets.json").then((res) =>
  res.json()
);
export default function Main({
  inProgress,
  resolved,
  setInProgress,
  setResolved,
  data,
  setData,
}) {
  const data1 = use(ticketPromise);
  const [jsonData, setJsonData] = useState(data1);
  const [resolveData, setResolveData] = useState([]);
  const [taskText, setTaskText] = useState(
    "Select a ticket to add to Task Status"
  );
  const [resolveText, setResolveText] = useState("No resolved tasks yet.");

  function handleResolve(id) {
    const newData = data.filter((card) => card.id !== id);
    setData(newData);
    const newJsonData = jsonData.filter((card) => card.id !== id);
    setJsonData(newJsonData);
    if (newData.length === 0) {
      setTaskText("Select a ticket to add to Task Status");
    }
  }

  return (
    <>
      <div className="max-w-[1440px] mx-auto flex md:flex-row flex-col-reverse gap-5 md:p-0 p-2.5">
        <Suspense
          fallback={
            <span className="loading loading-infinity loading-xl"></span>
          }
        >
          <Data
            setTaskText={setTaskText}
            inProgress={inProgress}
            setInProgress={setInProgress}
            resolved={resolved}
            setResolved={setResolved}
            jsonData={jsonData}
            data={data}
            setData={setData}
          />
        </Suspense>

        <section className=" flex flex-col gap-10">
          <div>
            <h1 className="text-2xl font-semibold text-[#34485A]">
              Task Status
            </h1>
            <div
              id="task-container"
              className="overflow-auto md:max-h-[700px] "
            >
              <h1 id="task-text" className="text-[#627382]">
                {taskText}
              </h1>
              {data.map((card) => (
                <TaskCard
                  setResolveText={setResolveText}
                  inProgress={inProgress}
                  setInProgress={setInProgress}
                  resolved={resolved}
                  setResolved={setResolved}
                  resolveData={resolveData}
                  setResolveData={setResolveData}
                  handleResolve={handleResolve}
                  key={card.id}
                  card={card}
                ></TaskCard>
              ))}
            </div>
          </div>
          <div className="md:mb-0 mb-5">
            <h1 className="text-2xl font-semibold text-[#34485A]">
              Resolved Task
            </h1>
            <div id="resolve-container">
              <h1 id="resolve-text" className="text-[#627382]">
                {resolveText}
              </h1>
              {resolveData.map((card) => (
                <ResolveCard key={card.id} card={card}></ResolveCard>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
