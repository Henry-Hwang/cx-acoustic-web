import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black text-white">
      {/* Hero */}
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl font-bold mb-6">
          Next-Gen Audio Intelligence
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
          Studio-grade noise reduction, voice enhancement, and intelligent
          tuning powered by advanced DSP algorithms.
        </p>
        <button className="px-6 py-3 bg-green-500 rounded-xl hover:scale-105 transition">
          ▶ Listen Demo
        </button>
      </section>

      {/* Demo */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl mb-8">Audio Demo</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur">
            <h3 className="mb-4">Before</h3>
            <audio controls src="/audio/before.wav" className="w-full" />
          </div>

          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur">
            <h3 className="mb-4">After</h3>
            <audio controls src="/audio/after.wav" className="w-full" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl mb-10">Core Capabilities</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Noise Reduction",
            "Echo Cancellation",
            "Voice Enhancement",
            "Real-time Processing",
            "AI-based DSP",
            "Ultra-low Latency",
          ].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 p-6 rounded-2xl backdrop-blur"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl mb-10">Solutions</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {["Podcast", "Call Center", "Streaming"].map((item) => (
            <div
              key={item}
              className="bg-white/5 p-6 rounded-2xl backdrop-blur"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20">
        <h2 className="text-3xl mb-6">Build Better Audio Today</h2>
        <button className="px-6 py-3 bg-blue-500 rounded-xl hover:scale-105 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
}
