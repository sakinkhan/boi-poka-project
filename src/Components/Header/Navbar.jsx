import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <Link to={'/'}><li className="work-sans-font text-[18px] text-[#131313]/80 mx-6">Home</li></Link>
      <Link to={'/readlist'}><li className="work-sans-font text-[18px] text-[#131313]/80 mx-6">Listed Books</li></Link>
      <Link><li className="work-sans-font text-[18px] text-[#131313]/80 mx-6">Pages to Read</li></Link>
    </>
  );

  return (
    <div className="navbar bg-base-100 px-0 md:px-[135px] py-5">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a href="/" className="work-sans-font text-[18px] md:text-[24px] font-bold text-[#131313]"><i className="fa-solid fa-book-bookmark"></i> Book Vibe</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end gap-4">
        <a className="btn">Sign In</a>
        <a className="btn">Sign Up</a>
      </div>
    </div>
  );
};

export default Navbar;
