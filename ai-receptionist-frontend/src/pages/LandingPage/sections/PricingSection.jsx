import { motion } from "framer-motion";
import { pricingPlans } from "../../../data/pricing";

const PricingSection = () => {
  // Smooth scroll to pricing area
  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-base-100 to-base-200 text-center">
      <motion.h2
        className="text-4xl font-extrabold mb-12 text-primary tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Choose Your Plan
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pricingPlans.map((plan, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="card bg-base-100 shadow-2xl border border-base-300 hover:border-primary hover:shadow-primary/30 transition-all duration-300"
          >
            <div className="card-body items-center text-center">
              <h3 className="card-title text-2xl font-bold text-primary mb-2">{plan.name}</h3>
              <p className="text-lg font-semibold text-accent mb-4">{plan.price}</p>

              <ul className="mt-2 text-base-content/80 space-y-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center justify-center gap-2">
                    <span className="text-success">✔</span> {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "rgba(212, 89, 32, 1)",
                  color: "#fff",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={handleScrollToPricing}
                className="mt-6 px-6 py-2 rounded-full font-semibold bg-gradient-to-r from-primary to-accent text-white shadow-md hover:shadow-lg transition-all"
              >
                View Pricing
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
