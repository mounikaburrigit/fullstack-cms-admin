import { Link } from "react-router-dom";
import {
  FaPlus,
  FaFileAlt,
  FaImages,
  FaFolder,
} from "react-icons/fa";

const actions = [
  {
    title: "Add New Page",
    icon: <FaPlus />,
    color: "bg-blue-500",
    path: "/add-page",
  },
  {
    title: "Manage Pages",
    icon: <FaFileAlt />,
    color: "bg-green-500",
    path: "/pages",
  },
  {
    title: "Media Library",
    icon: <FaImages />,
    color: "bg-purple-500",
    path: "/media",
  },
  {
    title: "Categories",
    icon: <FaFolder />,
    color: "bg-orange-500",
    path: "/categories",
  },
];

const QuickActions = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action, index) => (
          <Link
            key={index}
            to={action.path}
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl ${action.color}`}
            >
              {action.icon}
            </div>

            <h3 className="mt-5 text-lg font-semibold text-slate-800">
              {action.title}
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Click to open this section.
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;