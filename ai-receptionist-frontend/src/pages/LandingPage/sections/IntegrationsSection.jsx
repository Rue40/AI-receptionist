import { motion } from "framer-motion";

const integrations = [
  "slack",
  "google",
  "zapier",
  "microsoft",
  "hubspot",
  "notion",
  "calendly",
];

const IntegrationsSection = () => {
  return (
    <section
      id="integrations"
      className="py-24 bg-gradient-to-b from-base-200 to-base-300 text-center relative overflow-hidden"
    >
      {/* Subtle floating background effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/10 blur-3xl opacity-50"
        animate={{ x: ["0%", "100%", "0%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Heading */}
      <motion.h2
        className="text-4xl font-extrabold text-primary mb-12 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Seamless Integrations, Zero Hassle
      </motion.h2>

      {/* Logos */}
      <motion.div
        className="flex flex-wrap justify-center gap-12 mb-12 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {integrations.map((logo, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="p-4 bg-base-100 rounded-2xl shadow-md hover:shadow-lg transition-all"
          >
            <img
              src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${logo}.svg`}
              alt={logo}
              className="w-10 h-10 opacity-70 hover:opacity-100 transition"
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Button */}
      <motion.button
        whileHover={{
          scale: 1.08,
          backgroundColor: "rgb(59,130,246)",
          color: "#fff",
          boxShadow: "0px 0px 20px rgba(59,130,246,0.5)",
        }}
        whileTap={{ scale: 0.95 }}
        className="btn btn-primary btn-lg rounded-full px-10 py-3 font-semibold shadow-md relative z-10"
        onClick={() => {
          const pricingSection = document.getElementById("pricing");
          if (pricingSection) pricingSection.scrollIntoView({ behavior: "smooth" });
        }}
      >
        Explore Integrations
      </motion.button>
    </section>
  );
};

export default IntegrationsSection;
