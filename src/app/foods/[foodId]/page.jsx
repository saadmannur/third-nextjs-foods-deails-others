import { CircleCheckBig, CornerDownRight, ListCheck, Star } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

export const metadata = {
    title: "Food Details",
    description: "expert of next js"
}

const FoodDetails = async ({ params }) => {
    const paramsPromise = await params;
    const { foodId } = paramsPromise;

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`);
    const data = await res.json();
    // console.log("food details",data.data)
    const foodDetails = data.data;
    // console.log(foodDetails)
    const { dish_name, category, alternative_names, image_link, cooking_steps, origin_and_popularity, price, rating, possible_price_in_dhaka, main_ingredients } = foodDetails;

    const { home_cooked, street_food_or_small_restaurant, cafe_or_healthy_eatery } = possible_price_in_dhaka;

    // "possible_price_in_dhaka": {
    //     "home_cooked": "BDT 150-300",
    //         "street_food_or_small_restaurant": "BDT 250-450",
    //             "cafe_or_healthy_eatery": "BDT 400-700"
    // },


    return (
        <div className='container mx-auto'>
            <h2 className='text-center'><small>Food details from Food Id: {foodId}</small> </h2>
            <div className='p-10 border border-gray-400 bg-base-300 rounded-2xl space-y-5'>
                <div>
                    <div className='flex justify-center items-center'>
                        <Image
                            src={image_link}
                            alt={dish_name}
                            width={300}
                            height={200}
                        ></Image>
                    </div>
                    <h3 className='text-center text-gray-500'><small>Category: {category}</small></h3>
                </div>
                <h2 className='font-bold text-3xl'>{dish_name}</h2>
                <h3 className='text-3xl font-bold'>Price: {price}tk.</h3>
                <small><h3 className='flex items-center text-lg gap-9'>Rating: <span className='flex text-lg items-center gap-1'><Star /> <span className=' font-semibold'>{rating}</span></span></h3></small>
                <div className='flex justify-center items-center py-4 gap-10'>
                    <button className='btn btn-success'>Buy Now</button>
                    <button className='btn btn-success btn-outline'>Explore More</button>
                </div>
                <div className="divider my-10"></div>
                <div className='space-y-2'>
                    <h2 className='text-xl font-semibold'>Alternative Names:</h2>
                    {
                        alternative_names.map((altName, i) => <p className='flex gap-2 items-center text-gray-500' key={i}><span></span><CircleCheckBig color="green" /><span>{altName}</span></p>)
                    }
                </div>
                <div>
                    <h3 className='text-xl font-semibold'>Origin and Popularity</h3>
                    <p className='text-gray-500 mt-2'>{origin_and_popularity}</p>
                </div>
                <div className='space-y-2'>
                    <h3 className='text-xl font-semibold'>Main Ingredients:</h3>
                    {
                        main_ingredients.map((ingredient, i) => <div className='flex gap-2 items-center text-gray-500' key={i}>
                            <span><CornerDownRight color="green" /></span>
                            <span>{ingredient}</span>
                        </div>)
                    }
                </div>
                <div className='space-y-2'>
                    <h3 className='text-xl font-semibold'>Cooking Steps:</h3>

                    {
                        cooking_steps.map((cookStep, i) => <div className='flex gap-2 items-center text-gray-500' key={i}>
                            <span><ListCheck color="green" /></span>
                            <span>{cookStep}</span>
                        </div>)
                    }
                </div>
                <div className='space-y-2'>
                    <h2 className='text-xl font-semibold'>Possible Price in Dhaka:</h2>
                    <ol>
                        <li>1. Home Cooked: <span className='text-gray-500'>{home_cooked}</span></li>
                        <li>2. Street Food or Small Restaurant: <span className='text-gray-500'>{street_food_or_small_restaurant}</span></li>
                        <li>3. Cafe or Healthy Eatery: <span className='text-gray-500'>{cafe_or_healthy_eatery}</span></li>
                    </ol>
                </div>

            </div>
        </div>
    );
};

export default FoodDetails;