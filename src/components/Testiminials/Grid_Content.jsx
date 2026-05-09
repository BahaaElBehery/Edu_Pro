import React from "react";
import Star from "../Icon/StarIcons";

const Grid_Content = () => {
  return (
    <div className="bg-white rounded-2xl px-5 gap-8 py-8 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex">
          <Star />
          <Star />
          <Star />
          <Star />
        </div>

        <img src="/99.svg" alt="" />
      </div>

      <p className="text-[#475569]">
        "The curriculum is incredibly practical. Within three months of
        finishing the Web Dev Bootcamp, I landed my first Junior Developer
        role!"
      </p>

      <div className="flex items-center gap-5">
        <img
          src="/chinese.png"
          alt=""
          className="w-15 h-15 object-cover bg-center"
        />
        <div className=" flex flex-col">
          <h6 className="font-bold text-lg">Jessica Bloom</h6>
          <p className="text-[#64748B]">Full Stack Developer</p>
        </div>
      </div>
    </div>
  );
};

export default Grid_Content;
