
import { NavLink, Link } from 'react-router';
import userIcon from "../assets/user.png";
import { AuthContext } from '../provider/AuthProvider';
import { use } from "react";
// import Link from 'daisyui/components/link';

const Navbar = () => {
  const { user } = use(AuthContext);
  return (
    <div className='flex justify-between items-center'>
      <div>{user && user.email}</div>
      <div className=""></div>
      <div className="nav gap-5 flex ">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="login-btn gap-3 flex">
        <img src={userIcon} alt="" />
        <Link to="/auth/login" className='btn btn-primary px-10'>Login</Link>
      </div>
    </div>
  );
};

export default Navbar;