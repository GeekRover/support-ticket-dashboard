import vector1 from "../assets/vector1.png";
import vector2 from "../assets/vector2.png";
export default function Banner({ inProgress, resolved }) {
  return (
    <>
      <div className="flex md:flex-row flex-col max-w-[1440px] px-2 md:px-0 my-10 gap-2.5 md:gap-6 md:my-[80px] mx-auto">
        <section className="bg-linear-to-bl from-[#632ee3] w-full h-52 md:h-auto to-[#9f62f2] rounded-lg flex items-center justify-center md:justify-between">
          <img
            className="hidden md:block w-[250px] h-full"
            src={vector1}
            alt=""
          />
          <div className="text-center text-white">
            <h1 className="space-y-4 text-2xl">In-Progress</h1>
            <h1 className="md:text-6xl text-3xl">{inProgress}</h1>
          </div>
          <img
            src={vector2}
            className=" hidden md:block w-[250px] h-full"
            alt=""
          />
        </section>
        <section className="bg-linear-to-bl from-[#54cf68] h-52 md:h-auto w-full to-[#00827a] items-center rounded-lg flex justify-center md:justify-between">
          <img
            src={vector1}
            className="hidden md:block w-[250px] h-full"
            alt=""
          />
          <div className="text-center text-white">
            <h1 className="space-y-4 text-2xl">Resolved</h1>
            <h1 className="md:text-6xl text-3xl">{resolved}</h1>
          </div>
          <img
            src={vector2}
            className="hidden md:block w-[250px] h-full"
            alt=""
          />
        </section>
      </div>
    </>
  );
}
