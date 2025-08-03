import { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { searchUser } from "../app/features/userDetailsSlice";

const NavBar = () => {
  const allUsers = useSelector((state) => state.userDetails.users);
  const [searchData, setSearchData] = useState('');
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(searchUser(searchData));
  }, [searchData, dispatch])
  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-slate-200 p-4 gap-4 md:gap-0">

      <div className="flex flex-col md:flex-row md:items-center md:gap-8 sm:gap-4">
        <span className="text-2xl font-bold text-blue-600">RS</span>

        <ul className="flex gap-6 sm:gap-3 font-medium text-gray-700 sm:text-sm mt-2 md:mt-0">
          <Link to='/' className="hover:text-blue-500 cursor-pointer">Create Post</Link>
          <Link to='/read' className="hover:text-blue-500 cursor-pointer">All Post ({allUsers.length})</Link>
        </ul>
      </div>


      <div className="flex items-center bg-white rounded-md px-3 py-1 shadow-sm w-full md:w-[700px] max-w-full">
        <IoIosSearch className="text-gray-500 text-xl mr-2" />
        <input
          className="outline-none bg-transparent text-sm w-full"
          type="text"
          placeholder="Search..."
          value={searchData}
          onChange={((e) => setSearchData(e.target.value))}
        />
      </div>
    </div>
  );
};

export default NavBar;