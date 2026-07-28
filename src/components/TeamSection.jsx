import { Users } from "lucide-react";

function TeamSection() {
  const team = [
    {
      id: 1,
      name: "Aryan Shah",
      role: "Founder & CEO",
      initials: "AS",
      bg: "bg-lime-400",
      text: "text-black",
    },
    {
      id: 2,
      name: "Priya Mehta",
      role: "Head of Product",
      initials: "PM",
      bg: "bg-sky-500",
      text: "text-white",
    },
    {
      id: 3,
      name: "Rohan Verma",
      role: "Lead Engineer",
      initials: "RV",
      bg: "bg-violet-500",
      text: "text-white",
    },
    {
      id: 4,
      name: "Sneha Kapoor",
      role: "Design Director",
      initials: "SK",
      bg: "bg-red-500",
      text: "text-white",
    },
  ];

  return (
    <section className="px-6 py-11">

      {/* Heading */}

      <div className="flex items-center justify-center gap-3 mb-12">

       

        <h2 className="text-3xl font-bold text-white">
          Meet Our Team
        </h2>

      </div>

      {/* Team Cards */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {team.map((member) => (

          <div
            key={member.id}
            className="bg-[#181818] border border-gray-700 rounded-3xl p-8 text-center hover:border-lime-400 hover:-translate-y-2 transition-all duration-300"
          >

            {/* Avatar */}

            <div
              className={`w-24 h-24 rounded-full ${member.bg} ${member.text}
              flex items-center justify-center text-3xl font-bold mx-auto mb-6`}
            >
              {member.initials}
            </div>

            {/* Name */}

            <h3 className="text-2xl font-semibold text-white">
              {member.name}
            </h3>

            {/* Role */}

            <p className="text-gray-400 mt-2">
              {member.role}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TeamSection;