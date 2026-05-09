import React from "react";
import All_Grid from "./All_Grid";
import { Link } from "react-router";

const Browse = () => {
  return (
    <div className="w-11/12 mx-auto mt-32 flex flex-col">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold">
          <span className="max-md:hidden">One</span>{" "}
          <span>Popular Courses</span>
        </h1>
        <div className="flex items-center justify-between">
          <p className="text-[#64748B] max-md:max-w-[300px] max-md:hidden">
            Discover our most trending courses across multiple disciplines,
            curated for your success.
          </p>
          <div className="flex items-center gap-3">
            <Link className="text-[#135BEC]">
              <span className="max-md:hidden">Browse All</span>{" "}
              <span className=" hidden max-md:flex font-bold">
                See All
              </span>{" "}
            </Link>
            <img src="/arrow.svg" alt="" className="w-3 h-3 max-md:hidden" />
          </div>
        </div>
      </div>
      {/* second Sec */}
      <All_Grid />
    </div>
  );
};

export default Browse;
