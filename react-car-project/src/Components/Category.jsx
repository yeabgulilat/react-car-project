import Data from "../Shared/Data";
// import { Link } from "react-router";
export default function Category() {
  return (
    <div className="mt-40">
      <h2 className="text-center text-3xl  font-bold mb-6 ">Browse by Type</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-6 px-20 mb-30 self-center">
        {Data.Category.map((car, index) => (
          <div key={index}>
            <div
              key={car.id}
              className="border border-gray-200  p-3 flex flex-col rounded-md items-center cursor-pointer hover:shadow-md ">
              <img src={car.icon} alt="" width={40} height={40} />
              <p className="mt-2">{car.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
