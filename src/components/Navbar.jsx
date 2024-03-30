import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <>
            <header>
                <nav className="bg-white flex justify-around">
                    <div className="logo">
                        <img src="" alt=""/>
                    </div>
                    <ul>
                        <li>
                            <NavLink className="" to='/'>Home</NavLink>
                        </li>
                        <li>
                            <NavLink className="" to='/video-to-gif'>Video to gif</NavLink>
                        </li>
                        <li>
                            <NavLink className="" to='/frames-to-gif'>Frames to gif</NavLink>
                        </li>
                        <li>
                            <NavLink className="" to='/gif-to-frames'>Gif to frames</NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}

export default Navbar