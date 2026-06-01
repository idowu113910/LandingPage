import heavy from "../assets/heavy.svg";
import search from "../assets/search.svg";
import profile from "../assets/profile.svg";

const Home = () => {
  return (
    <>
      <div className="border-b py-5 px-25 gap-24.5 border-[#E8E0E0]">
        <nav className="flex mt">
          <div className="flex gap-10 ">
            <a href="" className="font-medium text-[16px] text-[#000000]">
              Home
            </a>
            <a href="" className="font-medium text-[16px] text-[#000000]">
              Programs
            </a>
            <a href="" className="font-medium text-[16px] text-[#000000]">
              Pricing
            </a>
          </div>

          <img src={heavy} alt="" className="w-169.5 h-11" />

          <div className="flex gap-10 ">
            <a href="" className="font-medium text-[16px] text-[#000000]">
              Contact
            </a>
            <a href="" className="font-medium text-[16px] text-[#000000]">
              About
            </a>
            <a href="" className="font-medium text-[16px] text-[#000000]">
              Faq
            </a>
          </div>

          <div className="flex gap-5  h-7">
            <img src={search} alt="" className="w-7 h-7" />
            <img src={profile} alt="" className="w-7 h-7" />
          </div>
        </nav>
      </div>
    </>
  );
};

export default Home;
