import CatererCard from "../components/CatererCard";
import { caterers } from "../data/caterers";

export default function Caterers() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Browse Caterers</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {caterers.map(c => (
          <CatererCard key={c.id} caterer={c} />
        ))}
      </div>
    </div>
  );
}
