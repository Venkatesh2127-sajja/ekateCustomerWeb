export default function CatererCard({ caterer }) {
  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition">
      <img src={caterer.image} className="h-48 w-full object-cover rounded-t" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{caterer.name}</h3>
        <p className="text-gray-600">₹{caterer.price} / plate</p>
        <p className="text-sm">⭐ {caterer.rating}</p>

        <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded">
          View Menu
        </button>
      </div>
    </div>
  );
}
