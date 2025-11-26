import { motion } from "framer-motion";

const verticals = [
  {
    title: "Home Service",
    desc: "Capture new service call info, schedule and escalate emergencies.",
  },
  {
    title: "Contractors",
    desc: "Keep projects moving with instant scheduling and updates.",
  },
  {
    title: "Legal",
    desc: "Never miss a client inquiry. Book consultations on autopilot.",
  },
  {
    title: "Real Estate",
    desc: "Capture leads, schedule showings, and qualify buyers instantly.",
  },
  {
    title: "Technology",
    desc: "AI-driven support that keeps your business running 24/7.",
  },
  {
    title: "Finance",
    desc: "Secure, compliant, and always available for client inquiries.",
  },
  {
    title: "Small Business",
    desc: "More leads, more bookings, more revenue — without the overhead.",
  },
];

const VerticalsSection = () => {
  return (
    <section id="verticals" className="py-20 bg-base-100 text-center">
      <motion.h2
        className="text-3xl font-bold text-primary mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Built for Every Industry
      </motion.h2>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {verticals.map((v, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="card bg-base-200 shadow-md hover:shadow-lg border border-base-300"
          >
            <div className="card-body">
              <h3 className="card-title text-xl text-primary">{v.title}</h3>
              <p className="text-base-content/80">{v.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default VerticalsSection;
