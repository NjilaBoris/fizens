import React from "react";
import { ArrowUpRightIcon } from "lucide-react";

const Button = () => {
  return (
    <div className='relative gap-6 py-1 w-fit  flex items-center pl-5 rounded-full bg-primary-200'>
      <span className='text-primary text-center text-[1.2rem]'>
        Get Started Free
      </span>
      <div className='relative  justify-end bg-primary flex items-center  text-white rounded-full p-3'>
        <ArrowUpRightIcon className=' size-7 ' />
      </div>
    </div>
  );
};
export default Button;
