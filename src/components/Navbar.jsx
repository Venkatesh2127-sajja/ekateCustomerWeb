import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll && current > 80) {
        setShow(false); // scrolling down
      } else {
        setShow(true); // scrolling up
      }
      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const links = [
    { name: "Home", path: "/" },
    { name: "Caterers", path: "/caterers" },
    { name: "Orders", path: "/orders" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-transform duration-300
      ${show ? "translate-y-0" : "-translate-y-full"}
      bg-white/80 backdrop-blur shadow-sm`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-orange-600">
          eKateApp
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`font-medium ${
                location.pathname === l.path
                  ? "text-orange-600"
                  : "text-gray-700 hover:text-orange-600"
              }`}
            >
              {l.name}
            </Link>
          ))}

          <Link
            to="/login"
            className="bg-orange-500 text-white px-5 py-2 rounded-full"
          >
            Login
          </Link>
        </div>

        {/* Mobile */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col px-6 py-6 gap-6">
            {links.map(l => (
              <Link
                key={l.path}
                to={l.path}
                onClick={() => setOpen(false)}
                className="text-lg"
              >
                {l.name}
              </Link>
            ))}

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="bg-orange-500 text-white py-3 text-center rounded-full"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
