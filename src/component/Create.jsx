import { useState } from "react";
import { useDispatch } from "react-redux";
import { fethcPosts } from "../app/features/userDetailsSlice";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [users, setUsers] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsers({ ...users, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(fethcPosts(users))
    navigate('/read')


  };

  return (
    <div className="max-w-[80%] mx-auto mt-4 bg-white p-8 rounded-xl shadow-md">
      <h2 className=" font-semibold flex justify-center mb-6">Fill the Data</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>

        <div>
          <label className="block text-gray-600 mb-1">Name</label>
          <input
            name="name"
            type="text"
            value={users.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>


        <div>
          <label className="block text-gray-600 mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={users.email}
            onChange={handleChange}
            placeholder="rana@example.com"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-gray-600 mb-1">Age</label>
          <input
            name="age"
            type="text"
            value={users.age}
            onChange={handleChange}
            placeholder="Enter your age"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>


        <div className="flex flex-col space-y-2">
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={users.gender === "Male"}
              onChange={handleChange}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-gray-700">Male</span>
          </label>

          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={users.gender === "Female"}
              onChange={handleChange}
              className="accent-blue-600 w-4 h-4"
            />
            <span className="text-gray-700">Female</span>
          </label>
        </div>


        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Create;
