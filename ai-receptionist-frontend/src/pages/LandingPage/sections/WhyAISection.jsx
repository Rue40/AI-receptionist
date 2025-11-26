import { motion } from "framer-motion";

export default function WhyAISection() {
  const features = [
    {
      title: "Natural",
      description:
        "AI that understands, responds, and engages like a real assistant.",
    },
    {
      title: "Effortless Professionalism",
      description:
        "Every call handled with care, consistency, and professionalism.",
    },
    {
      title: "More Time, Less Distraction",
      description: "Stay focused on growth, not missed calls or interruptions.",
    },
    {
      title: "Scales as You Grow",
      description:
        "Whether you’re a solo entrepreneur or a growing firm, AI grows with you.",
    },
    {
      title: "24/7, So You Don’t Have to Be",
      description: "AI answers calls all day, every day.",
    },
    {
      title: "Connected & Informed",
      description:
        "Access to instant knowledge from live insights and analytics.",
    },
  ];

  return (
    <section className="bg-[#0b132b] text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Why AI? Peace of mind for you <br /> and your callers.
        </h2>
        <p className="text-gray-400 text-lg">
          AI that sounds human, works tirelessly, and knows your business inside
          out.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-[#1c2541] rounded-2xl p-6 text-left shadow-md border border-white/5 hover:border-red-500/50 transition"
          >
            <h3 className="text-xl font-semibold mb-2 text-orange-400">
              {f.title}
            </h3>
            <p className="text-gray-300">{f.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-semibold hover:scale-105 transition">
          Get Started
        </button>
        <button className="px-8 py-3 ml-4 border border-white/20 rounded-full hover:bg-white/10 transition">
          See Pricing
        </button>
      </div>
    </section>
  );
}
