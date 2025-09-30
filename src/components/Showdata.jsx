import toast, { Toaster } from 'react-hot-toast';

export default function Showdata({
  x,
  inProgress,
  setInProgress,
  setData,
  setTaskText,
}) {
  function handleCLick(cardInfo) {
    // console.log(cardInfo);
    setTaskText("");
    setData((prev) => {
      const exists = prev.some((item) => item.id === cardInfo.id);
      if (exists) return prev;
      setInProgress(inProgress + 1);
      return [...prev, cardInfo];
    });

    toast.success(`"${cardInfo.title}" added to Task Status`);
  }

  return (
    <div
      onClick={() => handleCLick(x)}
      className="shadow-xl rounded p-4 bg-white flex flex-col gap-2.5    "
    >
      <span className="flex justify-between items-center">
        <h1 className="font-medium text-lg text-[#001931] w-1/2 md:w-fit">
          {x.title}
        </h1>

        <span
          className={`${
            x.status == "Open" ? "bg-[#B9F8CF]" : "bg-[#F8F3B9]"
          } p-1.5 rounded-full flex items-center gap-1`}
        >
          <div
            className={`size-[16px] ${
              x.status == "Open" ? "bg-[#02A53B]" : "bg-[#FEBB0C]"
            } rounded-full`}
          ></div>
          <h1 className={`${
            x.status == "Open" ? "text-[#0B5E06]" : "text-[#9C7700]"
          } font-medium`}>{x.status}</h1>
        </span>
      </span>
      <h1 className="text-[#627382]">{x.description}</h1>
      <span className="flex justify-between text-sm">
        <div className="flex md:gap-4 gap-1 md:flex-row flex-col">
          <h1>{x.id}</h1>
          <h1
            className={` ${
              x.priority == "MEDIUM PRIORITY"
                ? "text-yellow-500"
                : "text-green-500"
            } ${
              x.priority == "HIGH PRIORITY" ? "text-red-500" : "text-green-500"
            } ${
              x.priority == "CRITICAL PRIORITY"
                ? "text-red-700"
                : "text-green-500"
            }`}
          >
            {x.priority}
          </h1>
        </div>
        <div className="flex md:gap-4 gap-1 md:flex-row flex-col">
          <h1>{x.customer}</h1>
          <h1>{x.createdAt}</h1>
        </div>
      </span>
    </div>
  );
}
