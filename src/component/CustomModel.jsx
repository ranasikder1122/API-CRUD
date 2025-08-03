import { useSelector } from "react-redux"

const CustomModel = ({ id,  setShowPop }) => {
    const allUsers = useSelector((state) => state.userDetails.users);
    const singleUser = allUsers.find((element) => element.id === id);

    return (
        <div className='fixed inset-0 bg-black bg-opacity-80 flex 
        justify-center items-center z-[99]'>
            <div className='bg-white p-4 shadow-lg w-[300px] h-[250px] 
            rounded-lg relative'>
                <button
                    onClick={() => setShowPop(false)}
                    className='absolute top-2 right-2 text-sm text-gray-600 hover:text-black'
                >
                    ✕
                </button>
                {singleUser ? (
                    <div className='text-center mt-8 '>
                        <h3 className='text-xl font-semibold text-gray-800 mb-2'>{singleUser.name}</h3>
                        <p className='text-sm text-gray-600 mt-2'>{singleUser.email}</p>
                        <p className='text-sm text-gray-600 mt-2'>Age: {singleUser.age}</p>
                  
                        <p className='text-sm text-gray-600 mt-2'>Gender: {singleUser.gender || singleUser.gander || "N/A"}</p>
                        <p className='text-sm text-gray-600 mt-2'> Id:{singleUser.id}</p>
                    </div>
                ) : (
                    <p className='text-center text-gray-500 mt-12'>User not found</p>
                )}
            </div>
        </div>
    )
}

export default CustomModel