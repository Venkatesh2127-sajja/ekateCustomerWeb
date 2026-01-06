export default function StatusBadge({ status }) {
  const colors = {
    Pending: "bg-yellow-400",
    Accepted: "bg-blue-500",
    Preparing: "bg-purple-500",
    Completed: "bg-green-600"
  };

  return (
    <span className={`${colors[status]} text-white px-3 py-1 rounded text-sm`}>
      {status}
    </span>
  );
}
