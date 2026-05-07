// import { Link } from "react-router";

const NavBar = () => {
  return (
    <>
      <div className="flex justify-between w-full p-10 item-center">
        <img src="logo.svg" alt="logo image" />

        <ul className="flex justify-between p-3 text-xl w-120 ">
          <li className="cursor-pointer hover:scale-115 hover:text-blue-400 text-lg font-semibold ">
            Home
          </li>
          <li className="cursor-pointer hover:scale-115 hover:text-blue-400 text-lg font-semibold ">
            Search
          </li>
          <li className="cursor-pointer hover:scale-115 hover:text-blue-400 text-lg font-semibold ">
            New
          </li>
          <li className="cursor-pointer hover:scale-115 hover:text-blue-400 text-lg font-semibold ">
            Preowened
          </li>
        </ul>
        <button className="bg-blue-300 rounded-lg px-3 font-semibold">
          Submit Listing
        </button>
      </div>
    </>
  );
};
export default NavBar;
