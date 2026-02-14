import React from "react";
import { NavLink } from "react-router-dom";
function NavFilter() {
  return (
    <div className="filter-nav w-1/5 h-10  flex justify-between items-end list-none font-SFMedium">
      <NavLink
        to="/today"
        className={({ isActive }) =>
          isActive
            ? "text-black border-b-2 border-black"
            : "text-gray-400 hover:text-black"
        }
      >
        Today
      </NavLink>
      <NavLink
        to="/week"
        className={({ isActive }) =>
          isActive
            ? "text-black border-b-2 border-black"
            : "text-gray-400 hover:text-black"
        }
      >
        This Week
      </NavLink>
      <NavLink
        to="/month"
        className={({ isActive }) =>
          isActive
            ? "text-black border-b-2 border-black "
            : "text-gray-400 hover:text-black"
        }
      >
        This Month
      </NavLink>    
    </div>
  );
}

export default NavFilter;
