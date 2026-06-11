
import img1 from "../assets/hero-Section-images.gif";
export default function HeroSection() {
  return (
    <div className="w-full overflow-hidden">
      
      <section
        className="relative h-screen min-h-[900px] bg-cover bg-center"
        style={{
           backgroundImage: `url(${img1.src})`,
        }}
      >
       
        <div className="absolute inset-0 bg-black/45"></div>

        <div className="absolute inset-0 z-10 flex justify-evenly">
          <div className="w-px bg-white/10"></div>
          <div className="w-px bg-white/10"></div>
          <div className="w-px bg-white/10"></div>
          <div className="w-px bg-white/10"></div>
        </div>

        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <p className="uppercase tracking-[0.7rem] text-[14px] md:text-[18px] font-semibold mb-5">
            SSA HUNTER VALLEY
          </p>

          <h1 className="uppercase font-light text-[42px] md:text-[72px] leading-none">
            Grow Your Game With The
          </h1>

          <h2 className="uppercase font-bold text-[50px] md:text-[78px] leading-none mt-2">
            Professionals
          </h2>

          <div className="w-[280px] md:w-[350px] h-[2px] bg-white mt-6"></div>

          <div className="mt-8 bg-[#9BB43A]/70 px-8 py-2">
            <p className="uppercase tracking-[0.5rem] text-[15px] md:text-[22px]">
              Adopt • Nurture • Deliver
            </p>
          </div>

          <button className="mt-8 border border-[#9BB43A] rounded-full px-8 py-3 text-white hover:bg-[#9BB43A]/30 transition">
            Register Now
          </button>
        </div>

        <div className="absolute right-0 top-[45%] z-30 hidden lg:flex flex-col items-end">
          <div className="flex items-center text-white mb-10">
            <span className="text-[#a5c13a] mr-3">{`<<`}</span>
            <span className="uppercase text-sm font-semibold">Weather</span>
            <div className="ml-4 w-16 h-px bg-[#a5c13a]"></div>
          </div>

          <div className="bg-[#97AF3B]/90 w-[260px] h-[110px] flex items-center justify-between px-5">
            <div>
              <p className="text-white text-sm font-semibold">
                Hunter Valley
              </p>

              <div className="flex items-center mt-3">
                <span className="text-white text-5xl font-bold">19</span>
                <span className="text-white text-3xl">°C</span>
              </div>
            </div>

            <div className="text-white">
              <p className="font-semibold text-xl">Weather</p>
              <p className="text-xs">Saturday, 8 pm</p>
            </div>
          </div>

          <div className="flex items-center text-white mt-10">
            <span className="text-[#a5c13a] mr-3">{`<<`}</span>
            <span className="uppercase text-sm font-semibold">
              Ongoing Matches
            </span>
            <div className="ml-4 w-12 h-px bg-[#a5c13a]"></div>
          </div>

          <div className="flex items-center text-white mt-8">
            <span className="text-[#a5c13a] mr-3">{`<<`}</span>
            <span className="uppercase text-sm font-semibold">Score</span>
            <div className="ml-4 w-20 h-px bg-[#a5c13a]"></div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[#a5c13a] text-4xl z-30">
          ↓
        </div>
      </section>

      <section className="relative bg-[#f4f4f4] py-24 overflow-hidden">
        <div className="absolute left-0 top-0 text-[450px] leading-none font-bold text-[#dfe8b8] opacity-80">
          A
        </div>

        <div className="absolute inset-0 flex justify-evenly">
          <div className="w-px bg-black/5"></div>
          <div className="w-px bg-black/5"></div>
          <div className="w-px bg-black/5"></div>
          <div className="w-px bg-black/5"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <p className="text-[15px] md:text-[30px] leading-relaxed text-black">
            To be the first venue in the world to have
            <span className="text-[#9BB43A] font-semibold">
               60 multi surface courts
            </span>

             at one location and establish first one stop tennis academy
            in the Asia Pacific producing grand slam champions.
          </p>

          <div className="flex justify-center gap-10 md:gap-16 mt-20">
            <button className="text-black text-3xl font-semibold border-b-4 border-[#9BB43A] pb-3">
              About Us
            </button>

            <button className="text-gray-400 text-3xl font-semibold">
              Coaches
            </button>

            <button className="text-gray-400 text-3xl font-semibold">
              Vision
            </button>

            <button className="text-gray-400 text-3xl font-semibold">
              Mission
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}