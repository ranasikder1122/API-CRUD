import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { updateUser } from "../app/features/userDetailsSlice";

const Update = () => {
    const { id } = useParams(); 
    const allUsers = useSelector((state) => state.userDetails.users); // Get full user list
    const [updateData, setUpdateData] = useState({});

    useEffect(() => {
        if (id && allUsers.length > 0) {
            const singleUser = allUsers.find((element) => String(element.id) === String(id));

            if (singleUser) {
                setUpdateData(singleUser);
            }
        }
    }, [id, allUsers]);
    const dispatch = useDispatch()
    const Navigate =useNavigate()

    const handleChange = (e) => {
        setUpdateData({ ...updateData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateUser(updateData));
        Navigate('/read')
      
    };

    return (
        <div className="max-w-[80%] mx-auto mt-4 bg-white p-8 rounded-xl shadow-md">
            <h2 className="font-semibold flex justify-center mb-6">Edite the Data</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-gray-600 mb-1">Name</label>
                    <input
                        name="name"
                        type="text"
                        value={updateData.name || ""}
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
                        value={updateData.email || ""}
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
                        value={updateData.age || ""}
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
                            checked={updateData.gender === "Male"}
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
                            checked={updateData.gender === "Female"}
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

export default Update;