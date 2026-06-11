import playeing from "../assets/playeing.png";
import manandgirl from "../assets/manandgirl.png";
import ssa from "../assets/ssa.png"
export default function FooterSection() {
  const menu1 = ["About Us", "Programs"];
  const menu2 = ["Coaches", "Amenities"];
  const menu3 = ["News", "Blogs"];
  const menu4 = ["Matches"];
  const menu5 = ["Events"];
  const menu6 = ["FAQs"];

  return (
    <footer className="bg-[#f7f7f7] mt-20">
      <div className="grid lg:grid-cols-2">
        <div
          className="relative h-[280px] bg-cover bg-center"
          style={{
            backgroundImage: `url(${playeing.src})`,
          }}
        >
          <div className="absolute inset-0 bg-[#001826]/65"></div>

          <div className="relative z-10 h-full flex flex-col justify-center px-20 text-white">
            <div className="flex items-start gap-2">
              <h2 className="text-[56px] font-bold">Our Coaches</h2>

              <span className="w-3 h-3 rounded-full bg-white mt-3"></span>
            </div>

            <p className="mt-5 text-[18px] text-white/80 max-w-[420px]">
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s,
            </p>

            <button className="flex items-center gap-3 mt-10 text-white text-[18px]">
              Read More
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="relative bg-[#9EBB1F] h-[280px] overflow-hidden">
          <div className="absolute right-8 top-0 text-[260px] text-black/10 font-bold">
            🎾
          </div>

          <div className="h-full flex flex-col justify-center px-20 text-white relative z-10">
            <div className="flex items-start gap-2">
              <h2 className="text-[56px] font-bold">Events</h2>

              <span className="w-3 h-3 rounded-full bg-white mt-3"></span>
            </div>

            <p className="mt-5 text-[18px] text-white/90 max-w-[420px]">
              Lorem Ipsum has been the industry's standard dummy text ever since
              the 1500s,
            </p>

            <button className="flex items-center gap-3 mt-10 text-white text-[18px]">
              Read More
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-12 py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-[18px] text-[#222] mb-16">
          <div className="space-y-6">
            {menu1.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <div className="space-y-6">
            {menu2.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <div className="space-y-6">
            {menu3.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <div>
            {menu4.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <div>
            {menu5.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>

          <div>
            {menu6.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-300 pt-14">
          <div className="grid lg:grid-cols-3 gap-16">
            <div>
              <img
                src={ssa.src}
                alt="SSA Logo"
                className="w-[140px]"
              />
            </div>

            <div>
              <h3 className="text-[#9EBB1F] text-[28px] font-semibold">
                Signature Slam Academy
              </h3>

              <p className="mt-8 text-[#444]">
                30 Wills Hill Road, Lovedale, NSW
              </p>

              <div className="mt-6 space-y-4 text-[#444]">
                <p>📞 +91 5642589752</p>
                <p>✉️ info@ssagroup.com</p>
              </div>
            </div>

            <div>
              <h3 className="text-[#9EBB1F] text-[28px] font-semibold">
                Connect with us
              </h3>

              <div className="flex gap-5 mt-8 text-2xl">
                <span>f</span>
                <span>𝕏</span>
                <span>◎</span>
                <span>▶</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 text-white text-[14px]">
        <div className="bg-[#00395A] py-4 text-center">Terms And Condition</div>

        <div className="bg-[#234E4A] py-4 text-center">
          © 2023 All Rights Reserved www.signatureslamacademy.com
        </div>

        <div className="bg-[#9EBB1F] py-4 text-center">Privacy Policy</div>
      </div>
    </footer>
  );
}
