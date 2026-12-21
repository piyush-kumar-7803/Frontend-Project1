import React from "react";

const Card = () => {
  return (
    <div className="card">
      <div className="top">
        <div className="logo">
          <img
            src="https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Logo"
          />
        </div>
        <div className="button">
          Save
          <div className="symbol">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtecp_z1UuM9OHkeyjr3jlMIB3kJ844UerpdCF8L-vwQ&s=10"
              alt="Bookmark Symbol"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
