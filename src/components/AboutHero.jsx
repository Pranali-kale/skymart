import { Zap } from "lucide-react";

function AboutHero() {
  return (
    <section className="px-8 py-16 text-center">

      {/* Icon */}

      <div className="w-24 h-24 bg-lime-400 rounded-3xl flex items-center justify-center mx-auto mb-8">

        <Zap
          size={42}
          className="text-black fill-black"
        />

      </div>

      {/* Heading */}

      <h1 className="text-6xl font-bold">

        About{" "}

        <span className="text-lime-400">
          SkyMart
        </span>

      </h1>

      {/* Description */}

      <p className="text-gray-400 text-xl max-w-4xl mx-auto mt-8 leading-10">

        SkyMart is a next-generation e-commerce platform built
        to make online shopping fast, fair, and enjoyable —
        for everyone.

      </p>

    </section>
  );
}

export default AboutHero;