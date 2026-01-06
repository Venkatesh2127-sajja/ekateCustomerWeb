import { motion } from "framer-motion";
import { ShieldCheck, Wallet, Clock, Star } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* ================= HERO VIDEO ================= */}
      <section className="relative h-[90vh] overflow-hidden">

        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover contrast-110 saturate-110"
        >
          <source src="/catering.mp4" type="video/mp4" />
        </video>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            absolute inset-0
            bg-gradient-to-t from-black/40 via-black/20 to-transparent
            flex flex-col items-center justify-center text-center
          "
        >
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            Catering Made Effortless
          </h1>

          <p className="text-xl text-white/90 mb-6 drop-shadow">
            Weddings • Parties • Corporate Events
          </p>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-3 rounded-full text-lg shadow-xl">
            Explore Caterers
          </button>
        </motion.div>
      </section>

      {/* ================= WHY EKATEAPP ================= */}
      <section className="relative py-28 bg-orange-50 overflow-hidden">
        {/* subtle dot texture */}
        <div
          className="
            absolute inset-0 opacity-20
            bg-[radial-gradient(#fb923c_1px,transparent_1px)]
            [background-size:24px_24px]
          "
        />

        <h2 className="relative text-4xl font-bold text-center mb-16 text-gray-800">
          Why eKateApp?
        </h2>

        <div className="relative grid md:grid-cols-4 gap-12 px-10 max-w-7xl mx-auto">
          {[
            {
              icon: ShieldCheck,
              title: "Verified Caterers",
              desc: "All partners are quality checked & approved",
            },
            {
              icon: Wallet,
              title: "Transparent Pricing",
              desc: "Clear pricing with no hidden charges",
            },
            {
              icon: Clock,
              title: "On-Time Service",
              desc: "Food prepared and served on schedule",
            },
            {
              icon: Star,
              title: "Trusted Events",
              desc: "Used for weddings & corporate events",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="
                  group bg-white rounded-3xl p-10 text-center
                  shadow-md hover:shadow-2xl transition duration-300
                "
              >
                {/* icon with glow */}
                <div
                  className="
                    w-16 h-16 mx-auto mb-6 rounded-full
                    bg-orange-100 text-orange-600
                    flex items-center justify-center
                    transition-all duration-300
                    group-hover:bg-orange-500
                    group-hover:text-white
                    group-hover:shadow-[0_0_30px_rgba(249,115,22,0.6)]
                  "
                >
                  <Icon size={32} />
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* smooth separator */}
      <div className="h-24 bg-gradient-to-b from-orange-50 to-transparent" />

      {/* ================= SERVICES (HORIZONTAL SCROLL) ================= */}
      <section className="py-28 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Catering for Every Occasion
        </h2>

        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-8 px-10 pb-4 w-max">
            {[
              { img: "/wedding.jpg", title: "Wedding Catering" },
              { img: "/corporate.jpg", title: "Corporate Catering" },
              { img: "/party.jpg", title: "Party Catering" },
              { img: "/birthday.jpg", title: "Birthday Catering" },
              { img: "/live.jpg", title: "Live Food Counters" },
              { img: "/outdoor.jpg", title: "Outdoor Events" },
              { img: "/festival.jpg", title: "Festival Catering" },
              { img: "/custom.jpg", title: "Custom Menus" },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  min-w-[280px] bg-white rounded-3xl overflow-hidden
                  shadow-md hover:shadow-xl hover:-translate-y-1
                  transition
                "
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-44 w-full object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-700">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Scroll horizontally to explore more services →
        </p>
      </section>

      {/* separator */}
      <div className="h-24 bg-gradient-to-b from-white to-orange-50" />

      {/* ================= STATS ================= */}
      <section className="py-20 bg-gradient-to-r from-orange-400 to-orange-500 text-white">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
          }}
          className="grid md:grid-cols-4 text-center max-w-6xl mx-auto"
        >
          {[
            "500+ Caterers",
            "25k+ Events",
            "1M+ Guests",
            "4.8⭐ Rating",
          ].map((stat) => (
            <motion.div
              key={stat}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h3 className="text-4xl font-bold">
                {stat.split(" ")[0]}
              </h3>
              <p className="text-lg opacity-90">
                {stat.split(" ").slice(1).join(" ")}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-28 bg-gradient-to-b from-white to-orange-50">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 px-10 max-w-7xl mx-auto">
          {[
            { msg: "Best wedding catering experience ever!", name: "Ramesh", place: "Hyderabad" },
            { msg: "Very professional team and delicious food.", name: "Anita", place: "Bangalore" },
            { msg: "Our corporate event was handled perfectly.", name: "Suresh", place: "Chennai" },
            { msg: "Guests loved the food and presentation.", name: "Meghana", place: "Pune" },
          ].map((t, i) => (
            <div
              key={i}
              className="
                bg-white rounded-3xl p-8
                shadow-md hover:shadow-xl transition
              "
            >
              <p className="text-gray-700 italic mb-6">
                “{t.msg}”
              </p>
              <div className="font-semibold text-gray-800">
                — {t.name}
              </div>
              <div className="text-sm text-gray-500">
                {t.place}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
