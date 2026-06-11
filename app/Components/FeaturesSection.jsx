import backgroundImage from "../assets/featurs-back.png";
import groundImage from "../assets/groundimg.png";
import mangameImage from "../assets/man-game.png";


export default function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-[#f7f7f7] py-24">
      <div
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{
         backgroundImage: `url(${backgroundImage.src})`,
        }}
      />

      <div className="absolute inset-0 flex justify-evenly pointer-events-none">
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
        <div className="w-px bg-gray-200"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8">
        <div className="flex justify-between items-start mb-16">
          <div>
            <div className="flex items-start gap-3">
              <h2 className="text-[56px] font-bold leading-none">
                Key Features
              </h2>
              <span className="w-3 h-3 rounded-full bg-[#9EBB1F] mt-3"></span>
            </div>

            <p className="text-[20px] text-gray-700 mt-6">
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s.
            </p>
          </div>

          <button className="bg-[#9EBB1F] text-white px-10 py-4 rounded-full hover:opacity-90 transition">
            Register Now
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-x-28 gap-y-8">
          {[
            "First venue in the world",
            "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium",
            "First facility in the world to have capabilities to hold WTA & ATP events on any three court surface at one location",
            "First tennis academy in the world to have capabilities to stage WTA & ATP events too",
            "First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium; 5 Star Hunter Valley resort and airport all in 500 meters radius",
            "First one stop tennis academy in Asia Pacific",
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-5">
              <span className="text-[#9EBB1F] text-3xl mt-1">→</span>

              <p className="text-[22px] leading-[1.8] text-[#333]">
                {item}
              </p>
            </div>
          ))}

          {[
            "First venue in the world",
            "First venue in the world to have 60 multi surface courts (20 clay & 30 hard + 10 natural grass) at one location alongside a stadium",
            "First facility in the world to have capabilities to hold WTA & ATP events on any three court surface at one location",
            "First tennis academy in the world to have capabilities to stage WTA & ATP events too",
            "First venue in the world with tennis academy, Equestrian Centre, 18 holes golf course, Exhibition Centre, Aboriginal Art & Culture Museum, Stadium; 5 Star Hunter Valley resort and airport all in 500 meters radius",
            "First one stop tennis academy in Asia Pacific",
          ].map((item, index) => (
            <div key={`right-${index}`} className="flex items-start gap-5">
              <span className="text-[#9EBB1F] text-3xl mt-1">→</span>

              <p className="text-[22px] leading-[1.8] text-[#333]">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-32">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-start gap-3">
                <h2 className="text-[56px] font-bold leading-none">
                  A Glimpse of Excellence
                </h2>

                <span className="w-3 h-3 rounded-full bg-[#9EBB1F] mt-3"></span>
              </div>

              <p className="text-[20px] text-gray-700 mt-6">
                Lorem Ipsum has been the industry's standard dummy text ever
                since the 1500s.
              </p>
            </div>

            <button className="bg-[#9EBB1F] text-white px-10 py-4 rounded-full hover:opacity-90 transition">
              Register Now
            </button>
          </div>

          <div className="grid grid-cols-12 gap-8 mt-14">
            <div className="col-span-12 lg:col-span-4">
              <img
                src={mangameImage.src}
                alt="Tennis"
                className="w-full h-[500px] object-cover rounded-md"
              />
            </div>

            <div className="col-span-12 lg:col-span-8">
              <img
                src={groundImage.src}
                alt="Court"
                className="w-full h-[500px] object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}