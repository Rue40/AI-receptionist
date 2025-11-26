export default function HeroSection() {
  return (
    <section
      className="relative h-screen w-full flex items-center justify-center text-center text-white bg-cover bg-center"
      // style={{
      //   backgroundImage:
      //     "url('https://images.unsplash.com/photo-1581092795360-7f6a7e9b54b4?auto=format&fit=crop&w=1920&q=80')",
      // }}
    >
    

      {/* Content */}
      <div className="relative z-10 px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Never Miss a Call, Never Miss an Opportunity
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-200">
          AI-powered call answering that works like you do — without coffee
          breaks. Capture every lead and stay connected 24/7.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-semibold hover:scale-105 transition">
            Get Started
          </button>
          <button className="px-6 py-3 bg-white/10 border border-white rounded-full hover:bg-white/20 transition">
            Call Our AI
          </button>
        </div>
      </div>
    </section>
  );
}
