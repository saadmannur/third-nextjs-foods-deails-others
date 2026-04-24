import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const FoodCard = ({ food }) => {
    // console.log(food)

    const {id, dish_name, image_link, price, category } = food;
    return (
        <div>
            <div className="flex flex-col card bg-base-300 h-full shadow-sm border border-gray-300">
                <figure className='p-2 flex justify-center overflow-hidden items-center '>
                    <Image
                        src={image_link}
                        alt={dish_name}
                        width={200}
                        height={100}
                        className='object-cover'
                    ></Image>
                </figure>
                <div className="card-body flex-1  ">
                    <h2 className="card-title">
                        {dish_name}
                        <div className="badge badge-secondary">NEW</div>
                    </h2>
                    <p>Price: ${price}</p>
                    <p>{category}</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary">Add To Cart</button>
                        <Link href={`foods/${id}`}>
                            <button className="btn btn-ghost ">Show Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;