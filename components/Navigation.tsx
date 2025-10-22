"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MenuIcon, XIcon } from "lucide-react";

const Navigation = () => {
  const items = [
    {
      Name: "Home",
      href: "/",
    },
    {
      Name: "Features",
      href: "/features",
    },
    {
      Name: "About",
      href: "/about",
    },
    { Name: "Pricing", href: "/pricing" },
    { Name: "Blog", href: "/blog" } as const,
  ];
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className='w-full fixed top-0 z-3'>
      <div className='px-5 py-5 xl:px-20 xl:py-7 w-full'>
        <div className='flex items-center justify-between'>
          <span className='flex items-center gap-1 z-4'>
            <Image
              src='/images/Logo-Blue.svg'
              alt='logo'
              width={30}
              height={30}
              className='md:w-[40px] z-4 md:h-[40px] object-cover object-center xl:w-[30px] xl:h-[30px]'
            />
            <span className='text-[1.6rem] xl:text-[1.5rem] md:text-[2.2rem] md:font-bold'>
              fizens
            </span>
          </span>
          <nav className='hidden rounded-full  xl:flex items-center group  justify-center bg-gray-5 font-normal gap-6 p-3'>
            {items.map((item, index) => (
              <>
                <div className='w-2 h-2 bg-primary rounded-full' />
                <Link
                  href={item.href}
                  key={index}
                  className='flex items-center hover:text-primary-100 text-gray-90 justify-center'>
                  {item.Name}
                </Link>
              </>
            ))}
          </nav>
          <button className='hidden z-5 xl:flex bg-primary text-white px-4 py-2 rounded-full'>
            Get Started
          </button>{" "}
          <button
            onClick={() => setIsOpen((open) => !open)}
            className='xl:hidden bg-primary text-white p-3 rounded-full'>
            {isOpen ? <XIcon /> : <MenuIcon className='text-[1rem] z-4' />}
          </button>
        </div>
      </div>
      {isOpen ? (
        <section className=' w-full overflow-clip fixed z-2  top-0'>
          <div className='h-dvh w-full flex  items-center justify-center bg-primary text-white'>
            <div className='w-[80%]' style={{ padding: "0.5rem" }}>
              <nav className='h-full cursor-pointer  items-center flex flex-col gap-6 p-3'>
                {items.map((item, index) => (
                  <Link
                    href={item.href}
                    key={index}
                    style={{ fontSize: "1.5rem" }}
                    className={"cursor-pointer"}
                    onClick={() => setIsOpen(false)}>
                    {item.Name}
                  </Link>
                ))}
              </nav>
              <Image
                src='/images/Divider.png'
                alt='divider'
                width={500}
                height={500}
                style={{ marginTop: "1rem" }}
              />
              <div className='w-full'>
                <button
                  style={{ marginTop: "2rem", width: "100%", padding: "1rem" }}
                  className='bg-white text-primary px-4 py-2 rounded-full'>
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </section>
  );
};
export default Navigation;
