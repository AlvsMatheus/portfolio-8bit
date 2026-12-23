import { useState } from "react";
import { crabanimated, crabwhite } from "../../constants";
import { useScroll } from "../../contexts/Scroll.context";

const Button = ({ ref, phrase, phrasetwo }) => {
  const { scrollTo } = useScroll();

  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    scrollTo(ref);

    setTimeout(() => {
      if (window.projectsEnterAnimation) {
        window.projectsEnterAnimation.restart();
      }
    }, 50);
  };

  return (
    <button className="hidden md:block" onClick={handleClick}>
      <span
        className="relative hover:cursor-pointer overflow-hidden bg-white flex items-center justify-center rounded-l-full lg:w-50 lg:h-15 w-30 h-10 md:pl-3 pl-5 border border-black"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span
          className={` fill ${
            hovered ? "border-[200px] border-black w-full" : "w-[0]"
          }`}
        />

        <span className="relative z-10 flex items-center w-full">
          <span className="max-lg:block hidden md:w-10">
            <img
              src={hovered ? crabwhite : crabanimated}
              alt=""
              className=" transition-all duration-500"
            />
          </span>
          <span className="hidden lg:block md:w-12">
            <img
              src={hovered ? crabwhite : crabanimated}
              alt=""
              className="transition-all duration-500"
            />
          </span>

          <p
            className={`w-full h-full text-black transition-all duration-500 ease-in-out md:text-[10px] lg:text-[17px] ${
              hovered ? "text-white" : "text-black"
            }`}
          >
            {hovered ? phrase : phrasetwo}
          </p>
        </span>
      </span>
    </button>
  );
};

export default Button;
