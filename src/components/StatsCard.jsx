const StatsCard = ({
  title,
  value,
  icon,
  iconBg,
  growth,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow border p-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500">{title}</p>
          <h2 className="text-3xl font-bold mt-2">{value}</h2>
          <p className="text-green-600 text-sm mt-2">
            ↑ {growth}% this month
          </p>
        </div>

        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${iconBg}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;