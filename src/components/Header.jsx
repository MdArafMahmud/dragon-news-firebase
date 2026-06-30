
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
return (
    <div className="flex justify-center items-center flex-col gap-3">
        <img className="w-[450px]" src={logo} alt="" />

        <p className='text-accent'>Lorem ipsum dolor sit amet consectetur.</p>
        <p>{format(new Date(), "EEEE, MMMM MM, yyyy")}</p>
    </div>
);
  
};
export default Header;