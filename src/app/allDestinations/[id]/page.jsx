import { DeleteDestination } from '@/components/destinations/DelateDestanation';
import { DestinationModal } from '@/components/destinations/DestanationModal';
import { Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaEdit } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';

const DestinationDetailsPage = async({params}) => {
    const {id}= await params
    console.log(id)

    const res = await fetch(`http://localhost:5000/destination/${id}`)
    const destination =await res.json()
    console.log(destination)

    const {destinationName,country,imageUrl,price,_id,category,description}=destination

    return (
        <div className='max-w-6xl mx-auto my-10'>
          <div className="flex justify-end mt-5 mb-2 gap-2">
          <DestinationModal destination={destination}/>
           <DeleteDestination  destination={destination}/>
          </div>
            <div className='border-2 border-blue-500/40 rounded-2xl p-5 space-y-3 shadow-sm'>
            <div className='overflow-hidden rounded-t-2xl'>
            <Image className='object-cover w-full rounded-t-2xl h-[350px]  transition-all duration-500 hover:scale-105' width={300} height={300} src={imageUrl} alt='destination image'/>
            </div>
            <p className='flex items-center gap-2'><FaLocationDot/> {country}</p>
            <div className='flex justify-between items-center font-bold'>
            <h1>{destinationName}</h1>
            <p>${price}</p>
            </div>
            <div>
                <p><span className='font-bold'>Over Viw :</span> {description}</p>
            </div>
            <Link href={`/allDestinations`}><p className='flex items-center gap-1 underline font-bold'><span>Back</span> </p></Link>
        </div>
        </div>
    );
};

export default DestinationDetailsPage;