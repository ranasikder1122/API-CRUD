import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUsers, showUsers } from "../app/features/userDetailsSlice";
import CustomModel from "./CustomModel";
import { Link } from "react-router-dom";

const Read = () => {
  const dispatch = useDispatch();
  const { users, loading, searchData } = useSelector((state) => state.userDetails);

  const [id, setId] = useState();
  const [showPop, setShowPop] = useState(false);
  const [radioData, setRadioData] = useState('');

  useEffect(() => {
    dispatch(showUsers());
  }, [dispatch]);

  if (loading) {
    return (
      <h2 className="text-center text-xl text-gray-700 mt-10">
        Loading...
      </h2>
    );
  }

  return (
    <div className="p-8">
      <div className="bg-slate-400 mt-[-20px] py-2 rounded-md shadow-md">
        <h2 className="flex justify-center mb-4 
        font-semibold text-2xl">All data</h2>

        <div className="flex justify-center gap-4 mb-6">
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              checked={radioData === ''}
              onChange={() => setRadioData('')}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-gray-700">All</span>
          </label>
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={radioData === "Male"}
              onChange={(e) => setRadioData(e.target.value)}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-gray-700">Male</span>
          </label>
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={radioData === "Female"}
              onChange={(e) => setRadioData(e.target.value)}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-gray-700">Female</span>
          </label>
        </div>
  </div>

      {showPop && (
        <CustomModel id={id} showPop={showPop} setShowPop={setShowPop} />
      )}

    
      <div className="flex flex-col items-center   gap-6  mt-[20px]">
        {users &&
          users
            .filter((element) => {
              if (searchData.length === 0) return true;
              return element.name.toLowerCase().includes(searchData.toLowerCase());
            })
            .filter((element) => {
              if (!radioData) return true;
              return element.gender === radioData;
            })
            .map((element) => (
              <div
                key={element.id}
                className="bg-white rounded-2xl shadow-xl p-6 
                transition hover:shadow-2xl w-full sm:w-1/2
                 md:w-1/3 lg:w-1/4 "
              >
                <h5 className="text-2xl font-semibold text-gray-800 mb-2 text-center">
                  {element.name}
                </h5>
                <h6 className="text-sm font-medium text-gray-500 mb-3 text-center">
                  {element.email}
                </h6>
                <p className="text-gray-600 text-sm mb-2 text-center">
                  Age: {element.age}
                </p>
                <p className="text-gray-600 text-sm mb-4 text-center">
                  Gender: {element.gender || "N/A"}
                </p>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => {
                      setId(element.id);
                      setShowPop(true);
                    }}
                    className="text-slate-600 hover:underline text-sm"
                  >
                    View
                  </button>
                  <Link
                    to={`/edite/${element.id}`}
                    className="text-blue-600 hover:underline text-sm "
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => dispatch(deleteUsers(element.id))}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default Read;
