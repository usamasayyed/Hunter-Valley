import groundImage from "../assets/ground.png";
import bed from "../assets/bed.png";
import gym from "../assets/gym.png";
import pool from "../assets/pool.png";



export default function FacilitiesSection() {
  const facilities = [
    {
      title: "Tennis",
      image: groundImage.src,
      tags: ["9 Clay Courts", "4 Hard Courts"],
    },
    {
      title: "Accommodation",
      image: bed.src,
      tags: ["5 Star Hotel"],
    },
    {
      title: "Fitness",
      image: gym.src,
      tags: ["Gym", "Fitness Room"],
    },
    {
      title: "Recovery",
      image: pool.src,
      tags: ["Spa", "Pool", "Massage"],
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

      <div className="absolute left-0 right-0 top-[32%] h-[42%] bg-gradient-to-r from-[#073B5A] to-[#7DA61F]"></div>

      <div className="absolute right-0 top-[18%] text-[35rem] font-bold text-white/10 leading-none select-none">
        S
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8">
        <div className="mb-16">
          <div className="flex items-start gap-3">
            <h2 className="text-[56px] font-bold leading-none">
              Facilities
            </h2>

            <span className="w-3 h-3 rounded-full bg-[#9EBB1F] mt-3"></span>
          </div>

          <p className="text-[20px] text-[#444] mt-8 max-w-[450px] leading-[1.8]">
            Lorem Ipsum has been the industry's standard dummy
            text ever since the 1500s.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-16">
          {facilities.map((item, index) => (
            <div key={index}>
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[420px] object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                    ▶
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <h3
                  className={`text-[42px] font-semibold ${
                    index < 2 ? "text-white" : "text-black"
                  }`}
                >
                  {item.title}
                </h3>

                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-1 rounded-full bg-[#9EBB1F] text-white text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p
                  className={`mt-5 text-[18px] leading-[1.8] max-w-[500px] ${
                    index < 2 ? "text-white/80" : "text-[#444]"
                  }`}
                >
                  Lorem Ipsum has been the industry's standard
                  dummy text ever since the 1500s.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}