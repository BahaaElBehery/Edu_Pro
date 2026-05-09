import React from "react";

const TenKPlus = ({ num, title }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <h3 className="text-[#135BEC] font-bold text-4xl">{num}</h3>
      <p className="text-[#64748B]">{title}</p>
    </div>
  );
};

export default TenKPlus;
