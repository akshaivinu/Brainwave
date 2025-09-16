import React from "react";
import Button from "./Button";
import { navigation } from "../constants/index";
import { useLocation } from "react-router-dom";

const Header = () => {
  const pathName = useLocation();

  return (
    <div
      className="fixed top-0 z-50 bg-n-8/90 backdrop-blur-sm border-b border-neutral-600
    lg:bg-n-9/90 lg:backdrop-blur-sm w-full
    "
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
        <a href="#hero" className="block w-[12rem] xl:mr-8">
          <img
            src="/assets/brainwave.svg"
            alt="Brainwave"
            width={190}
            height={40}
          />
        </a>

      <nav className="hidden fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent">
        <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
          {navigation.map((item) => (
            <a
              href={item.url}
              key={item.id}
              className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-purple-400 ${
                item.onlyMobile ? "lg:hidden" : ""
              } px-6 py-6 md:py-8 lg:-mr-0.25 lg:text-xs lg:font-semibold ${
                item.url === pathName.hash
                  ? "z-2 lg:text-white"
                  : "lg:text-gray-400/50"
              } lg:leading-5 lg:hover:text-white xl:px-12`}
            >
              {item.title}
            </a>
          ))}
        </div>
      </nav>
      
      <a
        href="#signup"
        className="button hidden mr-8 lg:text-white/50 hover:text-white lg:block"
      >
        New account
      </a>
      <Button className="hidden lg:flex " href={"#login"}>Sign in</Button>
    </div></div>
  );
};

export default Header;
