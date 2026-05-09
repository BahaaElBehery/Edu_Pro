import React from "react";

const GridThird = () => {
  return (
    <div className="flex flex-col items-center gap-3 ">
      <img src="/Container-1.png" alt="" className="max-sm:w-20 max-sm:h-20" />
      <div className="flex flex-col">
        <h6 className="text-lg font-bold max-sm:text-sm">Dr. Sarah Jenkins</h6>
        <p className="text-[#135BEC] max-sm:text-xs">Software Architecture</p>
      </div>
    </div>
  );
};

export default GridThird;
