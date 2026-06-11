import img1 from "../assets/aboutus-1.png";
import img2 from "../assets/aboutus-2.png";
import img3 from "../assets/aboutus-3.png";
import img4 from "../assets/aboutus-4.png";

export default function AboutSection() {
  return (
    <>
      <section className="relative bg-[#f7f7f7] py-24 overflow-hidden">
        <div className="absolute inset-0 flex justify-evenly pointer-events-none">
          <div className="w-px bg-gray-200"></div>
          <div className="w-px bg-gray-200"></div>
          <div className="w-px bg-gray-200"></div>
          <div className="w-px bg-gray-200"></div>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <div className="flex items-start">
                <h2 className="text-[56px] font-bold leading-none">About Us</h2>

                <span className="w-3 h-3 bg-[#9EBB1F] rounded-full ml-3 mt-3"></span>
              </div>

              <p className="mt-10 text-[26px] leading-[1.7] text-[#333] max-w-[700px]">
                To be the first venue in the world to have 60 multi surface
                courts at one location and establish first one stop tennis
                academy in the Asia Pacific producing grand slam champions.
              </p>

              <div className="grid grid-cols-4 gap-12 mt-16 max-w-[800px]">
                <div>
                  <h3 className="text-[#9EBB1F] text-[48px] font-semibold">
                    20
                  </h3>
                  <p className="text-[28px]">courts</p>
                </div>

                <div>
                  <h3 className="text-[#9EBB1F] text-[48px] font-semibold">
                    12
                  </h3>
                  <p className="text-[28px]">coaches</p>
                </div>

                <div>
                  <h3 className="text-[#9EBB1F] text-[48px] font-semibold">
                    17
                  </h3>
                  <p className="text-[28px]">years</p>
                </div>

                <div>
                  <h3 className="text-[#9EBB1F] text-[48px] font-semibold">
                    10
                  </h3>
                  <p className="text-[28px]">clubs</p>
                </div>
              </div>

              <button className="mt-16 bg-[#9EBB1F] text-white px-10 py-4 rounded-full text-lg hover:opacity-90 transition">
                Read More
              </button>
            </div>

            <div>
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8">
                  <img
                    src={img1.src}
                    alt=""
                    className="w-full h-[260px] object-cover"
                  />
                </div>

                <div className="col-span-4">
                  <img
                    src={img2.src}
                    alt=""
                    className="w-full h-[260px] object-cover"
                  />
                </div>

                <div className="col-span-6">
                  <img
                    src={img3.src}
                    alt=""
                    className="w-full h-[320px] object-cover"
                  />
                </div>

                <div className="col-span-6">
                  <img
                    src={img4.src}
                    alt=""
                    className="w-full h-[320px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative py-40 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/quote-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#d9dde5]/80"></div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-30 text-center">
          <h2 className="text-white text-[36px] leading-[1.4] font-semibold">
            “ We have created an environment ideal for building craft. Our goal
            is to be recognized as the best tennis performance centre in the
            world.”
          </h2>

          <div className="w-full h-px bg-white/40 mt-16"></div>

          <div className="mt-12 text-start">
            <h4 className="text-white text-[30px] font-medium ">John Doe</h4>

            <p className="text-white/80 text-[22px] mt-2">Chairman</p>
          </div>
        </div>
      </section>
    </>
  );
}
