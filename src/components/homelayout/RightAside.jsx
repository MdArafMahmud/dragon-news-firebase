import SocialLogin from "./SocialLogin";
import FindUs from "./FindUs";
import QZone from "./Qzone";
// import React from "react";
const RightAside = () => {
  return (
    <div className="space-y-8">
      <SocialLogin></SocialLogin>
      <FindUs></FindUs>
      <QZone></QZone>
    </div>
  );
};

export default RightAside;