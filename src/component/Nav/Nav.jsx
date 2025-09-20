import React, { useState } from "react";
import "./Nav.css";
import logo from "../../assets/logo.png";
import { FaSearch } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { MdOutlineWhatshot } from "react-icons/md";
import { GiFamilyHouse } from "react-icons/gi";
import { MdBedroomParent } from "react-icons/md";
import { PiFarmFill } from "react-icons/pi";
import { MdOutlinePool } from "react-icons/md";
import { LuTentTree } from "react-icons/lu";
import { GiWoodCabin } from "react-icons/gi";
import { FaShopify } from "react-icons/fa6";
import { GiGreenhouse } from "react-icons/gi";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

function Nav() {
  const [visible, setvisible] = useState(false);

  return (
    <div className="Nav">
      {visible ? (
        <div className="hamburger">
          <Link to={"/Login"}>
            <div className="ham1">Login</div>
          </Link>

          <Link to={"/Signup"}>
            <div className="ham1">signup</div>
          </Link>

          <Link to={"/Listing"}>
            <div className="ham1">List your Home</div>
          </Link>

          <Link to={"/Help"}>
            <div className="ham1">Help center</div>
          </Link>
        </div>
      ) : (
        <div></div>
      )}
      <div className="nav1">
        <Link to={""}>
          <div className="logo">
            <img src={logo} alt="" width="40px" />
            <h1>Private Property Rentals</h1>
          </div>
        </Link>

        <div className="search">
          <input type="text" placeholder="Search destination" />
          <button>
            <span> Search</span> <FaSearch />
          </button>
        </div>

        <div className="ham">
          <button className="btn1">List your home</button>
          <button
            className="btn2"
            onClick={() => {
              setvisible((pre) => !pre);
            }}
          >
            <IoMdMenu className="svg1" />
            <CgProfile className="svg2" />
          </button>
        </div>
      </div>

      <div className="nav2">
        <NavLink to={""}>
          <div className="svg11">
            <MdOutlineWhatshot /> <h3>Trending</h3>
          </div>
        </NavLink>

        <NavLink to={"/Houses"}>
          <div className="svg11">
            <GiFamilyHouse /> <h3>Houses</h3>
          </div>
        </NavLink>

        <div className="svg11">
          <MdBedroomParent />
          <h3>Rooms</h3>
        </div>
        <div className="svg11">
          <PiFarmFill /> <h3>Farm House</h3>
        </div>
        <div className="svg11">
          <MdOutlinePool />
          <h3>pool House</h3>
        </div>
        <div className="svg11">
          <LuTentTree />
          <h3>Tent House</h3>
        </div>
        <div className="svg11">
          <GiWoodCabin />
          <h3>Cabins</h3>
        </div>
        <div className="svg11">
          <FaShopify />
          <h3>Shops</h3>
        </div>
        <div className="svg11">
          <GiGreenhouse />
          <h3>Forest House</h3>
        </div>
      </div>
    </div>
  );
}

export default Nav;
