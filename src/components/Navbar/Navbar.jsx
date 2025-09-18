import { IoMdNotificationsOutline } from "react-icons/io";
import userLogo from '../../assets/user.png'
const Navbar = () => {
    const nevItems =<>
           
           <li className='text-lg'>Home</li>
           <li className='text-lg'> Auctions</li>
           <li className='text-lg'>Categories</li>
           <li className='text-lg'>How to works</li>
         </>
   
    return (
        <div className="navbar  py-8 bg-white shadow-sm px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-10"
          >
           {nevItems}
          </ul>
        </div>

            <div><a className="btn btn-ghost "><span className="text-[#003EA4] text-2xl">Auction</span><span className="text-[#FFD337] font-bold text-3xl">Gallery</span></a></div>
        
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-10">
          {nevItems}
        </ul>
      </div>
      <div className="navbar-end">
        <div className="text-3xl "><IoMdNotificationsOutline /></div>
       <img className="w-10 ml-3" src={userLogo} alt="" />
      </div>
    </div>
    );
};

export default Navbar;