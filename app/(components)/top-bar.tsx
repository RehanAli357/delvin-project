import Image from "next/image";
import Logo from "@/public/delve-logo.webp";
import CartIcon from "@/public/shopping-cart.png";
import SearchIcon from "@/public/search-interface-symbol.png";
const Topbar = () => {
  return (
    <div className="flex justify-between item-center px-10 py-2">
      <div>
        <Image src={Logo} alt={"Logo"} width={130} />
      </div>
      <div className="flex gap-5 items-center">
        <div className="flex gap-5 font-bold mr-3">
          <p>AboutUs</p>
          <p>Contact</p>
          <p>Capabilites</p>
          <p>Resources</p>
          <p>Therepy Area</p>
        </div>
        <button className="text-white bg-blue-400 p-2 rounded-[5px]">
          Report Store
        </button>
        <button className="text-white bg-red-600 p-2 rounded-[5px]">
          Get Proposal
        </button>
        <div className="relative">
          <div className="absolute w-[20px] h-[20px] bg-red-600 rounded-2xl flex items-center justify-center text-amber-50 right-[-5px] top-[-10]">
            2
          </div>
          <Image src={CartIcon} alt={"Shop-cart"} width={30}/>
        </div>
        <div className="h-[20px] w-[1px] bg-gray-300"/>
        <Image src={SearchIcon} alt="search-icon" width={20}/>
      </div>
    </div>
  );
};

export default Topbar;
