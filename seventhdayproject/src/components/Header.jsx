import { FaSearch, FaBell, FaPlus } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

export default function Header() {
  return (
    <div className="flex justify-between items-center p-4 bg-white">
      <div className="flex items-center gap-3 w-full max-w-md bg-gray-100 px-3 py-2 rounded-full">
        <FaSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent outline-none w-full"
        />
      </div>
      <div className="flex items-center gap-4">
        <div className="py-1 px-1 bg-gray-200 border rounded-full ">
          <FaBell className="text-gray-500 text-md cursor-pointer" />
        </div>
        <div className="py-1 px-1 bg-gray-200 border rounded-full ">
          <FiMail className="text-gray-500 text-md cursor-pointer " />
        </div>

        <div className="text-gray-200">|</div>

        <img
          src="https://jooinn.com/images/portrait-of-man-27.jpg"
          alt="avatar"
          className="w-10 h-10 rounded-full cursor-pointer"
        />
        <span className="font-semibold">My Account</span>
      </div>
    </div>
  );
}
