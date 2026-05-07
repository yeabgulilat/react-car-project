export default function Hero() {
  return (
    <>
      <div className="flex flex-col items-center py-20 p-10 gap-6 h-162.5 bg-[#eef0fc] w-full">
        <p className="mb-3 text-center ">
          Find cars for sale and for rent near you
        </p>
        <h1 className="text-6xl font-bold text-center mb-15">
          Find Your Dream Car
        </h1>
        <div className="p-10 text-center bg-blue-300 w-150 rounded-2xl ">
          Search
        </div>
        <img src="tesla.png" alt="amazing tesla car image" />
      </div>
    </>
  );
}
