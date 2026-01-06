export default function MenuItem({ item }) {
  return (
    <div className="flex justify-between border-b py-3">
      <div>
        <h4 className="font-semibold">{item.name}</h4>
        <span className="text-sm text-gray-500">{item.type}</span>
      </div>
      <p>₹{item.price}</p>
    </div>
  );
}
