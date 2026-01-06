export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50">
      <div className="bg-white p-10 rounded-3xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-6"
        />

        <button className="w-full bg-orange-500 text-white py-3 rounded-full">
          Login
        </button>

        <p className="text-center text-sm mt-6 text-gray-600">
          Don’t have an account? <span className="text-orange-600">Register</span>
        </p>
      </div>
    </div>
  );
}
