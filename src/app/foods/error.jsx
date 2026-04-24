'use client'

const error = () => {
    return (
        <div className='flex justify-center items-center my-50'>
            <div className='text-red-500 text-2xl space-y-2 text-center h-screen'>
                <h2>Something Went Wrong!</h2>
                <h2>Please Try Again</h2>
            </div>
        </div>
    );
};

export default error;