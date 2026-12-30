import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left side animated image pair - both clearly visible */}
          <div className="w-full lg:w-1/3 grid grid-cols-2 gap-4 items-center">
            <div className="transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 animate-float">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={300}
                height={420}
                className="rounded-xl object-cover w-full h-64 md:h-72 shadow-xl border-4 border-white"
              />
            </div>
            <div className="transform rotate-3 translate-y-6 hover:rotate-0 hover:scale-105 transition-all duration-500 animate-float-delay-1">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={300}
                height={420}
                className="rounded-xl object-cover w-full h-64 md:h-72 shadow-xl border-4 border-white"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full lg:w-1/3 text-center my-6 lg:my-0 z-20 px-4">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side animated image pair - both clearly visible */}
          <div className="w-full lg:w-1/3 grid grid-cols-2 gap-4 items-center">
            <div className="transform -rotate-3 translate-y-6 hover:rotate-0 hover:scale-105 transition-all duration-500 animate-float-delay-1">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={300}
                height={420}
                className="rounded-xl object-cover w-full h-64 md:h-72 shadow-xl border-4 border-white"
              />
            </div>
            <div className="transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 animate-float-delay-2">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={300}
                height={420}
                className="rounded-xl object-cover w-full h-64 md:h-72 shadow-xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
