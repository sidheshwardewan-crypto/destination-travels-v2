export default function PopularDestinations() {
  const destinations = [
    {
      name: "Goa",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    },
    {
      name: "Manali",
      image:
        "https://images.unsplash.com/photo-1524498250077-390f9e378fc0",
    },
    {
      name: "Kerala",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",
    },
    {
      name: "Rajasthan",
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245",
    },
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Popular Destinations
        </h2>

        <p className="text-gray-600 text-center mb-10">
          Explore India's most beautiful places with Destination Travels.
        </p>

        <div className="grid md:grid-cols-4 gap-6">

          {destinations.map((destination) => (
            <div
              key={destination.name}
              className="rounded-2xl overflow-hidden shadow-lg group"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="p-4 bg-white">
                <h3 className="text-xl font-semibold">
                  {destination.name}
                </h3>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}