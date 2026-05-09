import React, { useState } from "react";
import { Link } from "react-router";

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="w-11/12 mx-auto flex items-center justify-between p-5">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <img src="/hat.svg" alt="" className="max-lg:hidden" />
            <img
              src="/responsive_img.svg"
              alt=""
              className="hidden max-lg:flex"
            />

            <h5 className="font-bold max-lg:hidden">Edu Pro</h5>
            <h5 className="font-bold text-[#135BEC] hidden max-lg:flex">
              Edu Pro
            </h5>
          </div>
          <div className="flex items-center gap-5 max-lg:hidden">
            <Link>Home</Link>
            <Link>Courses</Link>
            <Link>Instructors</Link>
            <Link>About</Link>
          </div>
        </div>
        <div className="flex items-center gap-5 max-lg:hidden">
          <div className="bg-[#F1F5F9] flex items-center p-1 px-3 gap-3 rounded-md">
            <img src="/Icon.svg" alt="" />
            <input
              type="search"
              className="border-none outline-none text-gray-600"
              placeholder="Search Courses ... "
            />
          </div>
          <Link className="font-bold">Login</Link>
          <Link className="bg-blue-500 text-white py-2 rounded-md px-2 ">
            Sign Up
          </Link>
        </div>
        {/* Responsive Design  */}

        <div className="hidden max-lg:flex items-center gap-8">
          <img src="/search.svg" alt="" />
          <img src="/hamburger.svg" alt="" onClick={() => setOpen(true)} />
        </div>

        {open && (
          <div
            className="absolute top-0 left-0 bg-black/60 inset-0"
            onClick={() => setOpen(false)}
          >
            <div className="w-[300px] h-full bg-white">
              <div className="flex flex-col items-center gap-5  py-20 ">
                <Link>Home</Link>
                <Link>Courses</Link>
                <Link>Instructors</Link>
                <Link>About</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
