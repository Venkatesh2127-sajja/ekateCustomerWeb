export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            eKateApp
          </h3>
          <p className="text-sm leading-relaxed">
            Your trusted platform for booking professional catering services
            for weddings, parties, and corporate events.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Caterers</li>
            <li className="hover:text-white cursor-pointer">Orders</li>
            <li className="hover:text-white cursor-pointer">Profile</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Services
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Wedding Catering</li>
            <li>Corporate Catering</li>
            <li>Party Catering</li>
            <li>Live Food Counters</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Contact
          </h4>
          <p className="text-sm">📍 Hyderabad, India</p>
          <p className="text-sm">📧 support@ekateapp.com</p>
          <p className="text-sm">📞 +91 98765 43210</p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} eKateApp. All rights reserved.
      </div>
    </footer>
  );
}
