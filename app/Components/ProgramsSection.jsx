import program1 from "../assets/programsimg-1.png";
import program2 from "../assets/programsimg-2.png";
import program3 from "../assets/programsimg-3.png";

export default function ProgramsSection() {
  const programs = [
    {
      title: "Academy",
      subtitle: "Live and train with us",
      image: program1.src,
    },
    {
      title: "Camps",
      subtitle: "Train like a pro with us",
      image: program2.src,
    },
    {
      title: "Performance",
      subtitle: "Elevate your game with us",
      image: program3.src,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f7f7f7] py-24">
      <div className="absolute inset-0 flex justify-evenly pointer-events-none">
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8">
        <div className="flex justify-between items-start mb-20">
          <div>
            <div className="flex items-start gap-3">
              <h2 className="text-[56px] font-bold leading-none">Programs</h2>

              <span className="w-3 h-3 rounded-full bg-[#9EBB1F] mt-3"></span>
            </div>

            <p className="text-[20px] text-[#444] leading-[1.8] mt-8 max-w-[650px]">
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book.
            </p>
          </div>

          <button className="bg-[#9EBB1F] text-white px-10 py-4 rounded-full hover:opacity-90 transition">
            Register Now
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl group h-[620px]"
            >
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/20"></div>

              <div className="absolute bottom-10 left-0 right-0 text-center text-white">
                <h3 className="text-[46px] font-semibold">{program.title}</h3>

                <p className="text-[22px] mt-2 text-white/90">
                  {program.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-28 overflow-hidden">
          <div className="flex items-center gap-16 whitespace-nowrap">
            <span className="text-[#9EBB1F] font-bold text-[90px] uppercase">
              Adopt
            </span>

            <span className="text-[#9EBB1F] text-[40px]">•</span>

            <span
              className="font-bold text-[90px] uppercase text-transparent"
              style={{
                WebkitTextStroke: "2px #9EBB1F",
              }}
            >
              Nurture
            </span>

            <span className="text-[#9EBB1F] text-[40px]">•</span>

            <span className="text-[#9EBB1F] font-bold text-[90px] uppercase">
              Deliver
            </span>

            <span className="text-[#9EBB1F] text-[40px]">•</span>

            <span
              className="font-bold text-[90px] uppercase text-transparent"
              style={{
                WebkitTextStroke: "2px #9EBB1F",
              }}
            >
              Adopt
            </span>

            <span className="text-[#9EBB1F] text-[40px]">•</span>

            <span className="text-[#9EBB1F] font-bold text-[90px] uppercase">
              Nurture
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
