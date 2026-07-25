import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const pages = [
  {
    id: 1,
    title: "Home",
    status: "Published",
    updated: "Today",
  },
  {
    id: 2,
    title: "About",
    status: "Draft",
    updated: "Yesterday",
  },
  {
    id: 3,
    title: "Services",
    status: "Published",
    updated: "2 Days Ago",
  },
  {
    id: 4,
    title: "Contact",
    status: "Draft",
    updated: "5 Days Ago",
  },
];

const RecentPages = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md mt-10 overflow-hidden">

      {/* Header */}

      <div className="flex items-center justify-between p-6 border-b">

        <h2 className="text-2xl font-bold text-gray-800">
          Recent Pages
        </h2>

        <Link
          to="/pages"
          className="text-blue-600 font-semibold hover:underline"
        >
          View All
        </Link>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="text-left px-6 py-4 text-gray-600">
                Title
              </th>

              <th className="text-left px-6 py-4 text-gray-600">
                Status
              </th>

              <th className="text-left px-6 py-4 text-gray-600">
                Updated
              </th>

              <th className="text-center px-6 py-4 text-gray-600">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {pages.map((page) => (

              <tr
                key={page.id}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="px-6 py-5 font-medium">
                  {page.title}
                </td>

                <td className="px-6 py-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                    ${
                      page.status === "Published"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {page.status}
                  </span>

                </td>

                <td className="px-6 py-5 text-gray-500">
                  {page.updated}
                </td>

                <td className="px-6 py-5">

                  <div className="flex justify-center gap-4">

                    <button className="text-blue-600 hover:text-blue-800">

                      <FaEdit />

                    </button>

                    <button className="text-red-600 hover:text-red-800">

                      <FaTrash />

                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RecentPages;