import {
  FaFileAlt,
  FaEdit,
  FaTrash,
  FaPlusCircle,
} from "react-icons/fa";

const activities = [
  {
    id: 1,
    title: "Home page published",
    time: "2 minutes ago",
    icon: <FaFileAlt />,
    color: "bg-green-500",
  },
  {
    id: 2,
    title: "About page updated",
    time: "15 minutes ago",
    icon: <FaEdit />,
    color: "bg-blue-500",
  },
  {
    id: 3,
    title: "Contact page created",
    time: "1 hour ago",
    icon: <FaPlusCircle />,
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Old page deleted",
    time: "Yesterday",
    icon: <FaTrash />,
    color: "bg-red-500",
  },
];

const Activity = () => {
  return (
    <div className="bg-white rounded-2xl shadow border border-gray-200 mt-8 p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between border-b pb-4 last:border-none"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${activity.color}`}
              >
                {activity.icon}
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  {activity.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {activity.time}
                </p>
              </div>
            </div>

            <button className="text-blue-600 hover:text-blue-800 font-medium">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Activity;