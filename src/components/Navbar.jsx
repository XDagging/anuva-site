import React, {useState, useContext} from "react";
import LanguageContext from "./Contexts"
import Marquee from "react-fast-marquee";
import { TypeAnimation } from 'react-type-animation';

export default function Navbar(props) {



    // const toggleLanguage = (e) => {
    //     if (e.target.value === "eng") {
    //         props.setIsEnglish(true);
    //     } else {
    //         props.setIsEnglish(false);
    //     }

    //     console.log("this occured btw")
       

    // }


    return (

        <>
            <div className="sticky top-0 left-0 w-full z-60 ">

            <div className="p-2 text-center bg-primary text-primary-content">
                <Marquee pauseOnHover={true}>
                    <div className="grid grid-cols-2 items-center">
                        <p className="font-1 font-bold text-lg">Time for Anu-Change</p>

                        <p className="font-1 font-bold text-lg">Want to join Anuva 4 smob? <a href="/support" className="link">Click Here</a></p>


                    </div>
                </Marquee>
                
                

            </div>
            <div className=" bg-base-100 shadow-sm  w-full">

            <nav className="navbar md:w-4/6 mx-auto">
                <div className="navbar-start font-1 p-2 flex-1">
                        <a href="/" className="flex flex-col">
                            <p className="font-bold md:text-4xl text-2xl">Anuva Maloo</p>
                            <p>for <b className="text-2xl">48th SMOB</b></p>
                        </a>
                    
                </div>
                <div className="md:block hidden">
                    <div className="flex flex-row gap-4">

                        <a href="/" className="btn btn-secondary font-1 btn-ghost">
                            Home
                            
                        </a>
                        <a href="/experience" className="btn btn-secondary font-1 btn-ghost">
                            My Experience
                            
                        </a>
                        <a href="/platform" className="btn btn-secondary font-1 btn-ghost">
                            Platform
                            
                        </a>
                        <a href="/support" className="btn btn-secondary font-1 btn-ghost">
                            Support us
                            
                        </a>

                        {/* <div className="join font-2">
                            <div id="eng" className="btn btn-outline join-item" onClick={(e) => toggleLanguage(e)}>
                                Eng
                            </div>
                            <div id="spa" className="btn btn-outline join-item" onClick={(e) => toggleLanguage(e)}>
                                Spa
                            </div>


                        </div> */}
                     

                    </div>

                </div>

                <div className="md:hidden block navbar-end flex-0">
                    <div className="dropdown dropdown-end">
  < div tabIndex={0} role="button" className="btn m-1 btn-ghost"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
</svg>
</div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm font-1">
    <li><a href="/">Home</a></li>
    <li><a href="/experience">My Experience</a></li>
    <li><a href="/platform">Platform</a></li>
    <li><a href="/support">Support us</a></li>
  </ul>
</div>

                </div>



            </nav>

            </div>




            </div>
            
            
        
        </>
    )

}