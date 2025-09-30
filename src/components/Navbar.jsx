export default function Navbar() {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm md:px-10">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">Ticket Dashboard</a>
        </div>
        <div className="flex gap-8 items-center">
          <a href="" className="hidden md:block">Home</a> 
          <a href=""className="hidden md:block">FAQ</a> 
          <a href=""className="hidden md:block">Changelog</a> 
          <a href=""className="hidden md:block">Blog</a> 
          <a href=""className="hidden md:block">Download</a> 
          <a href=""className="hidden md:block">Contact</a> 
          <button className="btn bg-linear-to-br from-[#422AD5] to-purple-400 text-white">+ New Ticket</button>
        </div>
      </div>
    </>
  );
}
