import { Link } from "react-router";
import Header from "../Header/Header";

import Second_Part from "../Second_Part/Second_Part";
import Grid from "../Grid/Grid";
import All_Grid from "../Grid/All_Grid";
import Browse from "../Grid/Browse";
import GridThird from "../GridThird/GridThird";
import All_GridThird from "../GridThird/All_GridThird";
import Star from "../Icon/StarIcons";
import Grid_Content from "../Testiminials/Grid_Content";
import All_Con from "../Testiminials/All_Con";

const Home = () => {
  return (
    <>
      <Header />
      <Second_Part />
      <Browse />
      <All_GridThird />
      <All_Con />
      <footer className="bg-[#0F172A] py-15 max-md:hidden">
        <div className="w-11/12 mx-auto grid grid-cols-4 gap-5 text-white">
          <div className="flex flex-col gap-8">
            <div className=" flex items-center gap-2">
              <img src="/hat.svg" alt="" />
              <p className="font-bold">EduPro</p>
            </div>
            <p className="text-[#94A3B8]">
              Empowering learners worldwide through quality education and
              expert-led training. Your journey to mastery starts here.
            </p>
            <div className=" flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-800">
                <img src="/facebook.svg" alt="" />
              </div>
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-800">
                <img src="/Vector.svg" alt="" />
              </div>
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-800">
                <img src="/insta.svg" alt="" />
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-8">
            <h6 className="font-bold">Quick Links</h6>
            <div className="flex flex-col items-center gap-1 text-[#94A3B8]">
              <p>Course Catalog</p>
              <p>Teaching Center</p>
              <p>Success Stories</p>
              <p>Contact Support</p>
            </div>
          </div>
          <div className="flex flex-col  gap-8">
            <h6 className="font-bold">Quick Links</h6>
            <div className="flex flex-col  gap-1 text-[#94A3B8]">
              <p>Course Catalog</p>
              <p>Teaching Center</p>
              <p>Success Stories</p>
              <p>Contact Support</p>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <h6 className="font-bold">Stay Updated</h6>
            <p className="text-[#94A3B8]">
              Get the latest course news and exclusive offers delivered to your
              inbox.
            </p>
            <input
              type="search"
              placeholder="Email Adress"
              className="py-2 px-5 bg-gray-800 border-none outline-none"
            />
            <button className="bg-[#135BEC] flex items-center justify-center py-2 cursor-pointer">
              Subscibe
            </button>
          </div>
        </div>
        <div className="w-11/12 mx-auto flex flex-col items-center justify-center pt-5 gap-10 h-full">
          <span className="bg-gray-700 h-[1px] w-full"></span>
          <h2 className="text-white">
            © 2024 EduPro LMS. All rights reserved.
          </h2>
        </div>
      </footer>
      <footer className="hidden max-md:flex items-center justify-center ">
        {/* res Footer */}
        <div className="flex flex-col items-center justify-center gap-8 py-5">
          <div className="flex items-center justify-center gap-3">
            <img src="/foto_res.svg" alt="" className="w-10 h-10" />
            <h3 className="text-xl font-bold">Edu Flow</h3>
          </div>
          <div className="flex items-center gap-5 px-5 *:font-bold">
            <Link>Courses</Link>
            <Link>About</Link>
            <Link>Contact</Link>
            <Link>Privacy</Link>
          </div>
          <div className="flex items-center gap-6 *:w-5 *:h-5">
            <img src="/global.svg" alt="" />
            <img src="/@.svg" alt="" />
            <img src="/soft.svg" alt="" />
          </div>
          <p className="text-sm text-[#94A3B8]">
            © 2024 EduFlow LMS. All rights reserved.
          </p>
        </div>
      </footer>

      <div className="hidden max-md:flex w-full h-[70px] py-5 px-8 bg-white sticky bottom-0 left-0 border-t border-gray-500 z-100  items-center  justify-center gap-8 *:text-sm">
        <div className="flex flex-col gap-1">
          <img src="/Home_Icon.svg" alt="" className="w-10 h-6" />
          <p>Home</p>
        </div>
        <div className="flex flex-col gap-1">
          <img src="/Explore_Icon.svg" alt="" className="w-10 h-6" />
          <p>Explor</p>
        </div>
        <div className="flex flex-col gap-1">
          <img src="/Courses_Icon.svg" alt="" className="w-10 h-6" />
          <p>Courses</p>
        </div>
        <div className="flex flex-col gap-1">
          <img src="/Profile_Icon.svg" alt="" className="w-10 h-6" />
          <p>Profile</p>
        </div>
      </div>
    </>
  );
};

export default Home;
