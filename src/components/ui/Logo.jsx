import { alves } from "../../constants/index.jsx";

const Logo = ({ img }) => {
  return (
    <div className="flex flex-col pt-10 gap-3 anim-logo"> 
      
      <div className="flex items-center">
        
        <div className="w-[60px] lg:w-[80px]">
          <img className="relative" src={alves} alt="alves" />
        </div>
        
  
        <div className="w-[20px] h-[40px] ms-2 flex items-center">
          <img src={img} alt="" />
        </div>
      </div>
      
      
      <p className="text-white text-[10px] md:text-[10px] lg:text-[13px] mt-[-10px] md:mt-[-12px] lg:mt-[-15px]">
        web developer
      </p>
    </div>
  );
};

export default Logo;
