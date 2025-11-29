import React from "react";

const ProductSection = () => {
  return (
    <div className="flex justify-around items-center gap-5 py-5 px-10 mt-5">
      <div className="">
        <p className="text-2xl font-semibold">Analysis from Recent Conference Coverage</p>
      </div>
      <div className="flex gap-2">
        <p className="text-blue-600 text-[18px] border-r h-[80px] pr-2" >1</p>
        <p>NIVOPOSTOP Marks first breakthrough in 20 years</p>
      </div>
      <div className="flex gap-2">
        <p className="text-blue-600 text-[18px] border-r h-[80px] pr-2">2</p>
        <p>Merus reported a 80% 12-month overall survival rate in HNSCC</p>
      </div>
      <div className="flex gap-2">
        <p className="text-blue-600 text-[18px] border-r h-[80px] pr-2">3</p>
        <p>Key Genitourinary Cancers Abstracts in ASCO 2025</p>
      </div>
      <div className="flex gap-2">
        <p className="text-blue-600 text-[18px] border-r h-[80px] pr-2">4</p>
        <p>A Glimpse into Trispecific Therapies in Focus in ASCO 2025</p>
      </div>
    </div>
  );
};

export default ProductSection;
