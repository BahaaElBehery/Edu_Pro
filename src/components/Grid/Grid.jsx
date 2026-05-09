import React from "react";

const Grid = () => {
  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="w-full bg-[url('/lap.png')] bg-cover bg-center bg-no-repeat relative py-32 rounded-t-md">
          <div className="absolute inset-0 p-5">
            <h2 className="bg-[#135BEC] text-white text-sm w-fit font-medium p-2 rounded-md">
              Development
            </h2>
          </div>

          <div className="relative z-10 text-white text-center"></div>
        </div>
        <div className="flex flex-col gap-3 px-3">
          <div className="flex items-center justify-between">
            <div className="flex  items-center gap-2 justify-between">
              <div className="flex items-center  gap-3">
                <img src="/star.svg" alt="" className="w-5 h-5" />
                <p>4.8 {"(1.2K)"}</p>
              </div>
            </div>

            <h5 className="text-[#135BEC] text-xl font-bold">&89.99</h5>
          </div>
          <h6 className="text-xl font-bold">
            Advanced Web Development Bootcamp
          </h6>
          <p className="text-[#64748B]">Dr. Sarah Jenkins</p>
        </div>
      </div>
    </>
  );
};

export default Grid;
