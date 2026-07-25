import {
  FaBars,
  FaBell,
  FaMoon,
  FaSearch,
} from "react-icons/fa";

import { FiUser } from "react-icons/fi";

const Navbar = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">

      <div className="h-16 px-6 flex items-center justify-between">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          {/* Mobile Menu */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-xl text-gray-700"
          >
            <FaBars />
          </button>

          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-xl px-4 py-2 w-96">

            <FaSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search pages..."
              className="bg-transparent outline-none ml-3 w-full"
            />

          </div>

        </div>

        {/* Right Section */}

        <div className="flex items-center gap-5">

          {/* Dark Mode */}

          <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-blue-100 flex items-center justify-center">

            <FaMoon />

          </button>

          {/* Notification */}

          <button className="relative w-10 h-10 rounded-xl bg-gray-100 hover:bg-blue-100 flex items-center justify-center">

            <FaBell />

            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></span>

          </button>

          {/* Profile */}

          <div className="flex items-center gap-3 cursor-pointer">

            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">

              <FiUser />

            </div>

            <div className="hidden md:block">

              <h3 className="font-semibold">
                Admin
              </h3>

              <p className="text-xs text-gray-500">
                Administrator
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;