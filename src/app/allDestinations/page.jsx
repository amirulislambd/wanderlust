import DestinationCart from "@/components/destinations/destinationCart/DestinationCart";
import React from "react";

const AllDestinations = async () => {
  const res = await fetch("http://localhost:5000/destination");
  const destinations = await res.json();
  console.log(destinations);

  return (
    <div className="container mx-auto my-10">
      <h1>All Destinations</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {destinations.map((destination) => (
          <DestinationCart destination={destination} key={destination._id} />
        ))}
      </div>
    </div>
  );
};

export default AllDestinations;
