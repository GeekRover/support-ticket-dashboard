import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content w-full ">
      {/* content section */}
      <section className="flex md:flex-row flex-col md:gap-0 gap-6  justify-between max-w-[1440px] mx-auto md:py-20 py-10 md:px-0 px-2">
        <div className="md:max-w-[350px] flex flex-col gap-4">
          <h1 className="text-2xl font-bold">Ticket Dashboard</h1>
          <p className="text-[#A1A1AA]">
            This dashboard helps you track, manage, and resolve support tickets
            efficiently. Stay updated on task status, progress, and resolutions
            in one place. For assistance or feedback, please contact the support
            team.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-medium">Company</h1>
          <a href="" className="text-[#A1A1AA]">
            About Us
          </a>
          <a href="" className="text-[#A1A1AA]">
            Our Mission
          </a>
          <a href="" className="text-[#A1A1AA]">
            Contact Saled
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-medium">Services</h1>
          <a href="" className="text-[#A1A1AA]">
            Products & Services
          </a>
          <a href="" className="text-[#A1A1AA]">
            Customer Stories
          </a>
          <a href="" className="text-[#A1A1AA]">
            Download Apps
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-medium">Information</h1>
          <a href="" className="text-[#A1A1AA]">
            Privacy Policy
          </a>
          <a href="" className="text-[#A1A1AA]">
            Terms & Conditions
          </a>
          <a href="" className="text-[#A1A1AA]">
            Join Us
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-xl font-medium">Social Links</h1>
          <span className="flex items-center gap-2.5 ">
            <FaSquareXTwitter />
            <h1 className="text-[#A1A1AA]">@Ticket-Dashboard</h1>
          </span>
          <span className="flex items-center gap-2.5 ">
            <FaLinkedin />
            <h1 className="text-[#A1A1AA]">@Ticket-Dashboard</h1>
          </span>
          <span className="flex items-center gap-2.5 ">
            <FaFacebookSquare />
            <h1 className="text-[#A1A1AA]">@Ticket-Dashboard</h1>
          </span>
          <span className="flex items-center gap-2.5 ">
            <MdEmail />
            <h1 className="text-[#A1A1AA]">support@ticket.io</h1>
          </span>
        </div>
      </section>
      {/* copyright section */}
      <section className="text-center">
        <hr className="max-w-[1440px] mx-auto text-gray-500" />
        <h1 className="py-8">© 2025 Ticket Dashboard. All rights reserved.</h1>
      </section>
    </footer>
  );
}
