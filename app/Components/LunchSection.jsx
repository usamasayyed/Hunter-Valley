import launchImage from "../assets/launchimg.png";
import CraigTiley from "../assets/Craig Tiley.png";
import StephenFarrow from "../assets/Stephen Farrow.png";
import Cameron from "../assets/Cameron Pearson.png";



export default function LaunchSection() {
  const locations = [
    {
      name: "Hunter Valley Golf And Country Club",
      distance: "220m",
    },
    {
      name: "Rydges Resort Hunter Valley",
      distance: "550m",
    },
    {
      name: "Cessnock Airport",
      distance: "1.7km",
    },
    {
      name: "Cressnock CBD",
      distance: "7km",
    },
    {
      name: "Nulkaba Public School",
      distance: "4.8km",
    },
    {
      name: "Cressnock Hospital",
      distance: "7.3km",
    },
    {
      name: "Mcdonalds, KFC, Oporto",
      distance: "7km",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f7f7f7] py-20">
      <div className="absolute inset-0 flex justify-evenly pointer-events-none">
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
      </div>

      <div className="relative z-10 max-w-[1500px] mx-auto">
        <div className="grid lg:grid-cols-2 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-b from-[#155861] to-[#8CAF16] text-white px-14 py-14">
            <p className="uppercase tracking-wide text-[18px] mb-8">
              Launching
            </p>

            <h2 className="text-[58px] font-bold leading-[1.15]">
              Signature Slam Academy
              <br />
              Hunter Valley
            </h2>

            <h3 className="text-[36px] mt-10 font-medium">
              SSA Connectivity
            </h3>

            <div className="mt-10 space-y-7">
              {locations.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <span className="text-xl">⛳</span>

                    <span className="text-[20px] font-medium whitespace-nowrap">
                      {item.name}
                    </span>

                    <div className="border-b border-dashed border-white/40 flex-1"></div>
                  </div>

                  <span className="text-[20px]">{item.distance}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={launchImage.src}
              alt="Launch"
              className="w-full h-full object-cover min-h-[750px]"
            />

            <div className="absolute bottom-8 right-12 flex gap-3">
              <div className="w-3 h-3 rounded-full bg-white"></div>
              <div className="w-3 h-3 rounded-full bg-white/40"></div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end mt-28 px-8">
          <div>
            <div className="flex items-start gap-3">
              <h2 className="text-[64px] font-bold leading-none">
                Meet our professionals
              </h2>

              <span className="w-3 h-3 rounded-full bg-[#9EBB1F] mt-3"></span>
            </div>

            <p className="text-[20px] text-[#444] mt-8 max-w-[550px] leading-[1.8]">
              Lorem Ipsum has been the industry's standard dummy
              text ever since the 1500s,
            </p>
          </div>

          <button className="bg-[#9EBB1F] text-white px-12 py-4 rounded-full hover:opacity-90 transition">
            View All
          </button>
        </div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20 px-8">
  {[
  {
    image: CraigTiley.src,
    name: "Craig Tiley",
    role: "CEO Tennis Australia & Australian Open",
  },
  {
    image: StephenFarrow.src,
    name: "Stephen Farrow",
    role: "Director - Tournament, Players & International Relations",
  },
  {
    image: Cameron.src,
    name: "Cameron Pearson",
    role: "Head Major Events - Tennis Australia",
  },
].map((person, index) => (
    <div key={index} className="group">
      <div className="overflow-hidden rounded-xl">
       <img
  src={person.image}
  alt={person.name}
  className="w-full h-[420px] object-cover transition duration-500 group-hover:scale-105"
/>
      </div>

      <div className="mt-5">
        <h3 className="text-[38px] font-semibold text-black">
          {person.name}
        </h3>

        <p className="text-[22px] text-[#444] italic leading-[1.6] mt-3 max-w-[380px]">
          {person.role}
        </p>
      </div>
    </div>
  ))}
</div>
      </div>
      
    </section>
  );
}