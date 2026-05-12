import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiLocationArrow1 } from 'react-icons/ci';
import { FaLocationDot } from 'react-icons/fa6';
import { MdArrowOutward } from 'react-icons/md';

const DestinationCart = ({destination}) => {
    const {destinationName,country,imageUrl,price,_id,category,description}=destination
    return (
        <div className='border-2 border-blue-500/40 rounded-2xl p-5 space-y-3 shadow-sm'>
            <div className='overflow-hidden rounded-t-2xl'>
            <Image className='object-cover w-full rounded-t-2xl h-[250px]  transition-all duration-500 hover:scale-105' width={300} height={300} src={imageUrl} alt='destination image'/>
            </div>
            <p className='flex items-center gap-2'><FaLocationDot/> {country}</p>
            <div className='flex justify-between items-center font-bold'>
            <h1>{destinationName}</h1>
            <p>${price}</p>
            </div>
            <div>
                <p className='line-clamp-2'>{description}</p>
            </div>
            <Link href={`/allDestinations/${_id}`}><p className='flex items-center gap-1 underline font-bold'><span>Book Now</span> <MdArrowOutward /></p></Link>
        </div>
    );
};

export default DestinationCart;