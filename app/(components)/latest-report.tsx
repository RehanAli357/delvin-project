import Book1Img from "@/public/book1.webp";
import Image from "next/image";
import Book2Img from "@/public/book2.webp";
import Book3Img from "@/public/book3.webp";
const LatestReport = () => {
  return (
    <>
      <div className="flex justify-start  px-10 mt-5 gap-5">
        <div className="w-[30%]">
          <p className="text-2xl font-semibold  pb-2">Latest Reports</p>
          <p>
            Get comprehensive insights into the healthcare industry and
            epidemiology-based market forecasts with a 360° panoramic picture of
            the market alongside the latest trends, developments, and future
            opportunities.
          </p>
        </div>
        <div className="flex ">
          <div className="relative">
            <div className="bg-red-500 absolute w-[40px] h-[40px] flex justify-center items-center text-white rounded-3xl">
              Sale
            </div>
            <Image src={Book1Img} alt="book-1" width={400} />
          </div>
          <div className="relative">
            <div className="bg-red-500 absolute w-[40px] h-[40px] flex justify-center items-center text-white rounded-3xl">
              Sale
            </div>
            <Image src={Book2Img} alt="book-1" width={400} />
          </div>
          <div className="relative">
            <div className="bg-red-500 absolute w-[40px] h-[40px] flex justify-center items-center text-white rounded-3xl">
              Sale
            </div>
            <Image src={Book3Img} alt="book-1" width={400} />
          </div>
        </div>
      </div>
      <div className="flex justify-start  px-10 mt-5 mb-5 gap-5">
        <div className="flex ">
          <div className="relative">
            <div className="bg-red-500 absolute w-[40px] h-[40px] flex justify-center items-center text-white rounded-3xl">
              Sale
            </div>
            <Image src={Book1Img} alt="book-1" width={600} />
          </div>
          <div className="relative">
            <div className="bg-red-500 absolute w-[40px] h-[40px] flex justify-center items-center text-white rounded-3xl">
              Sale
            </div>
            <Image src={Book2Img} alt="book-1" width={600} />
          </div>
        </div>
        <div className=" bg-gray-100 py-4 px-5 border-blue-500 rounded-[5px] ">
          <p className="text-2xl font-semibold  pb-2 mb-3">Report Store</p>
          <p>
            With over 7000 research reports in the repository covering 27
            therapeutic areas, stay updated about the most recent trends, news,
            and developments in the healthcare domain.
          </p>
          <button className="bg-blue-600 text-white p-2 mt-5 rounded-[5px]">
            Explore Now
          </button>
        </div>
      </div>
    </>
  );
};

export default LatestReport;
