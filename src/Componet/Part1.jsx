import { Play } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-start bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600674477167-df3c3b09fd23?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto  ">
        <h1 className="text-4xl border-2 border-white text-start md:text-6xl font-extrabold leading-tight text-white">
          Smarter Business <br /> Security Solutions
        </h1>
        <p className="mt-6 text-lg text-gray-200 max-w-2xl">
          Not only will this reduce the probability of crime happening on your
          property, it will reduce or eliminate any liability that falls on you
          if you can show you have solid, well-designed commercial building
          security systems in place.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex items-center gap-6">
          <a
            href="#"
            className="inline-block bg-lime-500 hover:bg-lime-600 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            Protect My Home →
          </a>

          <button className="flex items-center gap-3 text-white font-medium hover:opacity-80 transition">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur border border-white/30">
              <Play className="h-6 w-6 text-white" />
            </span>
            How it works
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
