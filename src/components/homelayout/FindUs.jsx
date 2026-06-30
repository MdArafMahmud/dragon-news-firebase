import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";


const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold mb-5">find us</h2>
      <div>
<div className="join join-vertical w-full bg-white">
        <button className="btn join-item"><FaFacebook></FaFacebook> Facebook</button>
        <button className="btn join-item"><FaTwitter></FaTwitter> Twitter</button>
        <button className="btn join-item"><FaInstagram></FaInstagram> Instagram</button>
</div>
      </div>
    
    </div>
  );
};

export default FindUs;