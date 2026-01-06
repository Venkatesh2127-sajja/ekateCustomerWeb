export default function Profile() {
  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="bg-white shadow rounded p-6 space-y-4">
        <input className="w-full border p-2 rounded" value="Sajja Venkatesh" />
        <input className="w-full border p-2 rounded" value="user@ekateapp.com" />
        <input className="w-full border p-2 rounded" value="6301535989" />
        <textarea className="w-full border p-2 rounded">
Hyderabad, India
        </textarea>

        <button className="w-full bg-orange-500 text-white py-3 rounded">
          Update Profile
        </button>
      </div>
    </div>
  );
}
