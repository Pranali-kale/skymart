function StorySection() {
  return (
    <section className="px-8 py-10">

      <div className="max-w-6xl mx-auto border border-gray-600 rounded-3xl bg-[#181818] p-10">

        {/* Heading */}

        <h2 className="text-4xl font-bold text-white mb-8">
          Our Story
        </h2>

        {/* Paragraph 1 */}

        <p className="text-gray-300 text-lg leading-9 mb-8">
          SkyMart started in 2022 as a small side project — two
          engineers tired of bloated, slow e-commerce experiences.
          We asked ourselves: what if shopping online was actually
          enjoyable?
        </p>

        {/* Paragraph 2 */}

        <p className="text-gray-300 text-lg leading-9 mb-8">
          Three years later, SkyMart serves over 50,000 customers
          across the country. We stock electronics, fashion,
          jewelry, home essentials, and everyday products —
          all at prices that don't require a second mortgage.
        </p>

        {/* Paragraph 3 */}

        <p className="text-gray-300 text-lg leading-9">
          We're still the same team at heart: obsessed with speed,
          transparency, and making you feel good about every
          purchase you make here.
        </p>

      </div>

    </section>
  );
}

export default StorySection;