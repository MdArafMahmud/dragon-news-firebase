
import {FcGoogle} from "react-icons/fc";
import {FaGithub} from "react-icons/fa";

const SocialLogin = () => {
  return (
    <div>
      <h2 className='font-bold mb-5'>Login with</h2>
      <div className="flex flex-col space-y-5">
        <button className="btn btn-outline btn-secondary w-full"> <FcGoogle size={23}/>Login with google</button>
        <button className="btn btn-outline btn-primary w-full"> <FaGithub size={22}/>Login with github</button>
      </div>
    </div>
   
  );
};

export default SocialLogin;