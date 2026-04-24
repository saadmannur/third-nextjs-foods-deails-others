"use client"
import { useState } from "react";


const Counter = () => {
    console.log("Counter component")

    const [count, setCount] = useState(0)

    return (
        <div>
            <h2 className='text-3xl font-semibold mt-6'>Counter: {count}</h2>
            <button onClick={()=>setCount(count + 1)} className='border p-2 my-5 rounded-2xl bg-amber-100 btn'>Increment</button>
        </div>
    );
};

export default Counter;