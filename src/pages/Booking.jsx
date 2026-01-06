import { useState } from "react";

export default function Booking() {
  const pricePerPlate = 450;
  const [guests, setGuests] = useState(100);

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Booking Details</h1>

      <div className="bg-white shadow rounded p-6 space-y-4">
        <input type="date" className="w-full border p-2 rounded" />
        <input type="text" placeholder="Event Location"
               className="w-full border p-2 rounded" />

        <input
          type="number"
          value={guests}
          onChange={e => setGuests(e.target.value)}
          className="w-full border p-2 rounded"
          placeholder="Number of Guests"
        />

        <p className="text-lg font-semibold">
          Total Price: ₹{guests * pricePerPlate}
        </p>

        <button className="w-full bg-green-600 text-white py-3 rounded">
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
