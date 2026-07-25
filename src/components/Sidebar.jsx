import {
  FaHome,
  FaFileAlt,
  FaPlus,
  FaImages,
  FaFolder,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const menus = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <FaHome />,
  },
  {
    name: "Pages",
    path: "/pages",
    icon: <FaFileAlt />,
  },
  {
    name: "Add Page",
    path: "/add-page",
    icon: <FaPlus />,
  },
  {
    name: "Media",
    path: "/media",
    icon: <FaImages />,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: <FaFolder />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
  
];

const Sidebar = () => {
  return (
    <aside className="w-72 bg-slate-950 text-white min-h-screen shadow-xl">

      <div className="h-20 flex items-center justify-center border-b border-slate-800">

        <h1 className="text-3xl font-bold text-blue-500">

          CMS Admin

        </h1>

      </div>

      <nav className="p-5">

        <ul className="space-y-2">

          {menus.map((menu) => (

            <li key={menu.name}>

              <NavLink
                to={menu.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-3 rounded-xl transition duration-300
                   ${
                     isActive
                       ? "bg-blue-600 text-white"
                       : "hover:bg-slate-800 text-slate-300"
                   }`
                }
              >
                <span className="text-xl">

                  {menu.icon}

                </span>

                {menu.name}

              </NavLink>

            </li>

          ))}

        </ul>

      </nav>

      <div className="absolute bottom-6 left-5 right-5">

        <button
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 py-3 rounded-xl transition"
        >
          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </aside>
  );
};

export default Sidebar;