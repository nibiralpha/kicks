"use client";
import "./index.css";
export default function Navbar() {
  return (
    <div className="menu flex items-center">
      <div className="flex justify-between items-center w-full">
        
        {/* 1. Added flex-1 to occupy left 1/3 */}
        <div className="left_menu flex flex-1 items-center">
          <div className="flex items-center font-semibold">
            <span>New Drops</span>
            <img src="/icons/caret_down.png" alt="" className="ml-2" />
          </div>
          <div className="flex items-center font-semibold">
            <span>Men</span>
            <img src="/icons/caret_down.png" alt="" className="ml-2" />
          </div>
          <div className="flex items-center font-semibold">
            <span>Women</span>
            <img src="/icons/caret_down.png" alt="" className="ml-2" />
          </div>
        </div>

        {/* 2. Logo stays in the middle */}
        <div className="logo font-bold">
          <img src="/icons/logo.png" alt="Logo" />
        </div>

        {/* 3. Added flex-1 and justify-end to occupy right 1/3 */}
        <div className="flex flex-1 items-center justify-end gap-10">
          <div><img src="/icons/search.svg" alt="" /></div>
          <div><img src="/icons/user.png" alt="" /></div>
          <div><img src="/icons/login.png" alt="" /></div>
        </div>

      </div>
    </div>
  );
}
