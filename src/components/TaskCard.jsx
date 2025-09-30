import toast, { Toaster } from 'react-hot-toast';


export default function TaskCard({
  card,
  handleResolve,
  resolved,
  setResolved,
  inProgress,
  setInProgress,
  resolveData,
  setResolveData,
  setResolveText,
}) {
  const handleComplete = (card) => {
    toast.success(`Task Completed "${card.title}"`);
    handleResolve(card.id);
    setResolveData([...resolveData, card]);
    setResolveText("");
    setInProgress(inProgress - 1);
    setResolved(resolved + 1);
  };

  return (
    <>
      <div className="shadow-xl bg-white p-4 rounded-lg my-4 md:w-[250px] space-y-3">
        <h1>{card.title}</h1>
        <button
          onClick={() => handleComplete(card)}
          className="btn btn-success w-full"
        >
          Complete
        </button>
      </div>
    </>
  );
}
