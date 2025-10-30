import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between">
      <div>Event Management Platfrom</div>
      <div className="flex gap-5">
        <div>Home</div>
        <div>Events</div>
        <div>Contacts</div>
      </div>
    </div>
  );
};

export default Navbar;
