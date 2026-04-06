import { Link } from 'react-router-dom';

const NavBar = () => {

    const navOptions = (
        <>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><a>Item 3</a></li>
        </>
    );

    return (
        <div className="navbar fixed top-0 left-0 w-full z-50 bg-black text-white shadow-md">

            {/* Container */}
            <div className="max-w-7xl mx-auto w-full px-4 flex justify-between items-center">

                {/* Left */}
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-white text-black rounded-box w-52">

                            {navOptions}
                        </ul>
                    </div>

                    <Link to="/" className="text-xl font-bold ml-2">
                        Prestige Palate
                    </Link>
                </div>

                {/* Center */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {navOptions}
                    </ul>
                </div>

                {/* Right */}
                <div className="navbar-end">
                    <button className="btn btn-primary">Order Now</button>
                </div>

            </div>
        </div>
    );
};

export default NavBar;