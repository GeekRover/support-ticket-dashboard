import Showdata from "./Showdata";

const Data = ({
  jsonData,
  inProgress,
  resolved,
  setInProgress,
  setResolved,
  data,
  setData,
  setTaskText,
}) => {
  //   console.log(data);
  return (
    <>
      <div className="md:w-[1130px] mb-20">
        <h1 className="text-2xl font-semibold text-[#34485A] mb-4">
          Customer Tickets
        </h1>
        {jsonData.length === 0 && (
          <span className="flex flex-col justify-center items-center">
            <span className="loading loading-infinity loading-xl"></span>
            <h1 className="text-green-900 font-medium">All Ticket Solved</h1>
            <h1 className="text-2xl font-inter font-medium">
              Waiting For New Tickets Hehe!
            </h1>
          </span>
        )}
        <section className="grid md:grid-cols-2 gap-5">
          {jsonData.map((x) => (
            <Showdata
              setTaskText={setTaskText}
              x={x}
              inProgress={inProgress}
              setInProgress={setInProgress}
              resolved={resolved}
              setResolved={setResolved}
              key={x.id}
              data={data}
              setData={setData}
            ></Showdata>
          ))}
        </section>
      </div>
    </>
  );
};

export default Data;
