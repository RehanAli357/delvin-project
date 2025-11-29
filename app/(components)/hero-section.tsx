import BannerImg from "@/public/desktop-sale-banner-blank.webp";
import Image from "next/image";
import SearchIcon from "@/public/search-interface-symbol.png";
import SalesImg from "@/public/sale-discount.webp";
const HeroSection = () => {
  return (
    <div>
      <div className="relative w-full h-[81vh] flex justify-between items-center ">
        <Image
          src={BannerImg}
          alt="banner-img"
          className="absolute z-[-1] top-[0]"
        />
        <div className="flex-col items-center justify-center ml-19">
          <p className="text-white text-3xl my-3.5">
            Healthcare Market Research Reports
          </p>
          <p className="text-white my-3.5">
            Go through our vast portfolio of Pharmaceutical and MedTech reports.
          </p>
          <div className="flex justify-start items-center bg-white p-2 rounded-[5px] gap-2.5 my-3.5">
            <Image src={SearchIcon} alt="search-icon" width={20} />
            <input
              type="text"
              placeholder="Search for reports"
              className="rounded-md w-[400px] flex-1 outline-none"
            />
          </div>
          <div className="flex gap-5">
            <button className="bg-blue-600 rounded-[5px] p-3 text-white">
              Report Store
            </button>
            <button className="bg-blue-600 rounded-[5px] p-3 text-white">
              Business Consulting
            </button>
          </div>
        </div>
        <div className="mr-10">
          <Image src={SalesImg} alt="sales-img" width={600} />
        </div>
      </div>
      <div className="bg-black text-white py-3 px-10  flex justify-between items-center mt-[-6px]" >
        <p>Stay tuned with exclusive ESMO 2025 coverage to get all the latest oncology updates</p>
        <button className="bg-blue-600 p-2">Contact Now</button>
      </div>
    </div>
  );
};

export default HeroSection;
