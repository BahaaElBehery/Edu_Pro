import TenKPlus from "./tenKPlus/TenKPlus";
import { Link } from "react-router";

const Second_Part = () => {
  return (
    <>
      <div className="w-full h-[600px] relative max-lg:hidden">
        <div className="w-11/12 px-10 mx-auto bg-[url(/Container.png)] h-full object-cover bg-center p-3 flex flex-col  justify-center gap-10 text-white">
          <div className="bg-blue-50/10 rounded-2xl backdrop-blur-md py-2 px-4  w-fit">
            <h6 className="text-[#135BEC]  font-bold ">Elevate Your Career </h6>
          </div>

          <h2 className="text-5xl font-bold max-w-2xl">
            Master New Skills with Expert-Led Courses
          </h2>
          <p className="text-[#CBD5E1] max-w-2xl">
            Join over 10,000 students learning from the best instructors
            worldwide. Start your journey today with access to 500+ premium
            resources.
          </p>
          <div className="flex items-center gap-5">
            <Link className="bg-[#135BEC] px-5 py-2">Enroll Now</Link>
            <Link className="bg-white/10 backdrop-blur-md py-2 px-3  w-fit">
              View All Courses
            </Link>
          </div>
        </div>

        <div className="absolute -bottom-10 left-0 translate-x-1/6 py-5 px-20 bg-white shadow-md shadow-gray-400 w-9/12 rounded-2xl flex items-center justify-between gap-10 ">
          <TenKPlus num={"10K+"} title={"Students Joined"} />
          <TenKPlus num={"500K+"} title={"Online Courses"} />
          <TenKPlus num={"100K+"} title={"Expert Instructors"} />
          <TenKPlus num={"95%"} title={"Satisfaction Rate"} />
        </div>
      </div>

      <div className="hidden max-lg:flex w-11/12 h-[400px] mx-auto flex-col items-center justify-center">
        <div className="w-full h-full mt-32">
          <img
            src="/Background_res.png"
            alt=""
            className="w-full h-full object-cover bg-center"
          />
        </div>

        <div className="flex max-sm:flex-col max-sm:gap-8 items-center gap-5 w-full py-10 justify-between">
          <div className="w-1/2 h-full flex flex-col items-center justify-center">
            <img src="/f-1.svg" alt="" className="w-8 h-8" />
            <h3 className="font-bold text-3xl max-sm:text-2xl">12K+</h3>
            <p className="text-[#64748B] max-sm:text-sm">ACTIVE STUDENTS</p>
          </div>
          <div className="w-1/2 h-full flex flex-col  items-center justify-center">
            <img src="/f-1.svg" alt="" className="w-8 h-8" />
            <h3 className="font-bold text-3xl max-sm:text-2xl">12K+</h3>
            <p className="text-[#64748B] max-sm:text-sm">ACTIVE STUDENTS</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Second_Part;
