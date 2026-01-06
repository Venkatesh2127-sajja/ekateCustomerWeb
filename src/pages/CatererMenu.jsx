import { menus } from "../data/menus";
import MenuItem from "../components/MenuItem";

export default function CatererMenu() {
  const menu = menus[0]; // dummy

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Royal Spice Caterers</h1>

      <div className="bg-white shadow rounded p-6">
        {menu.items.map(item => (
          <MenuItem key={item.id} item={item} />
        ))}

        <button className="mt-6 w-full bg-orange-500 text-white py-3 rounded">
          Book This Caterer
        </button>
      </div>
    </div>
  );
}
