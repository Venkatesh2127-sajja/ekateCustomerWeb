import StatusBadge from "../components/StatusBadge";

export default function Orders() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      <div className="bg-white shadow rounded p-6 flex justify-between">
        <div>
          <h3 className="font-semibold">Royal Spice Caterers</h3>
          <p>Wedding Catering • 200 Guests</p>
        </div>
        <StatusBadge status="Preparing" />
      </div>
    </div>
  );
}
