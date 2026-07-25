import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import QuickActions from "../components/QuickActions";
import RecentPages from "../components/RecentPages";
import Activity from "../components/Activity";

import {
  FaFileAlt,
  FaEye,
  FaPen,
  FaUsers,
} from "react-icons/fa";

const Dashboard = () => {
  return (
    <Layout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back 👋 Manage your CMS from one place.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatsCard
          title="Total Pages"
          value="28"
          growth="18"
          icon={<FaFileAlt className="text-2xl" />}
          iconBg="bg-blue-600"
        />

        <StatsCard
          title="Published"
          value="19"
          growth="12"
          icon={<FaEye className="text-2xl" />}
          iconBg="bg-green-600"
        />

        <StatsCard
          title="Draft Pages"
          value="9"
          growth="6"
          icon={<FaPen className="text-2xl" />}
          iconBg="bg-orange-500"
        />

        <StatsCard
          title="Visitors"
          value="14.8K"
          growth="25"
          icon={<FaUsers className="text-2xl" />}
          iconBg="bg-purple-600"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Recent Pages */}
      <RecentPages />

      {/* Recent Activity */}
      <Activity />
    </Layout>
  );
};

export default Dashboard;