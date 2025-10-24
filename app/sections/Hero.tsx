"use client";
import React from "react";
import Button from "@/components/Button";
import Image from "next/image";
import { pictures } from "@/constants";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className='pt-30 lg:pt-0 px-5 h-dvh w-full'>
      <div className='w-full h-full items-center flex flex-col lg:flex-row gap-8'>
        <div
          className='text-center  lg:text-left font-normal text-[2.6rem] lg:text-[3.7rem]
         leading-[38px] lg:leading-[59px]'>
          <h1 className=''>Start Managing</h1>
          <h1>Your Finance</h1>
          <div className='flex gap-4 items-center justify-center'>
            <div className='w-[4rem] hidden lg:flex items-center  h-px bg-gray-500'></div>
            <span className='text-gray-400' style={{ paddingBottom: "0.8rem" }}>
              With Our Tool
            </span>
          </div>
          <div className='flex items-center lg:mt-10'>
            <Button />
          </div>
        </div>
        <div className='flex items-center  flex-col gap-6 lg:order-3'>
          <div className='w-[0.7rem] h-[0.7rem]'>
            <Image
              src='/images/1 Cross.svg'
              alt='cross'
              height={200}
              width={200}
              className='w-full h-full'
            />
          </div>
          <h1 className='text-center text-nowrap'>
            Simplify your financial life. Our intuitive app <br /> makes
            managing your money effortless.
          </h1>
          <div className='flex items-center'>
            <div className='flex'>
              {pictures.map((picture, index) => (
                <motion.div
                  key={index}
                  initial={{ x: index * -16 }}
                  className='w-14 h-14 flex items-center justify-center relative'>
                  <Image
                    src={picture.images}
                    alt='picture'
                    key={index}
                    className='w-full h-full rounded-full border border-primary-200'
                    height={50}
                    width={50}
                  />
                </motion.div>
              ))}
            </div>
            <div className='font-semibold flex items-center text-[1.6rem]'>
              <h1 className='text-[1.6rem] font-semibold'>0.0</h1>M+
            </div>
          </div>
          <h1 className='text-[0.7rem] text-center'>
            Trusted to use by millions users over 140 countries
          </h1>
        </div>
        <div className='lg:order-2'>
          <Image
            src='/images/Phone Hero.png'
            alt='phone'
            width={500}
            height={500}
            className='w-full h-full'
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
