import React from "react";


import Navbar from "./Navbar"
import Footer from "./Footer"
import { FaInstagram, FaTiktok, FaEnvelope } from "react-icons/fa";






export default function Support(props) {



    return (

        <>

        <Navbar setIsEnglish={props.setIsEnglish} />

        <div className='hero h-fit'>
            <div className="hero-content w-full h-full gap-2">

                <div className="grid sm:grid-cols-2 w-full h-full gap-3 items-center ">

                <div className="text-center">
                    <h3 className="font-2 font-extrabold text-6xl">Want to help out?</h3>
                    <a href="https://docs.google.com/forms/d/e/1FAIpQLSfmGXT9RAui8IToMdasmUmFnwj7CqTyBFqe2D7DKTSjFWov3A/viewform?fbclid=PAZXh0bgNhZW0CMTEAAabtUB_JQ2QUaxu3NjFpGmqT4MG5Gq3GeFjOyq2hWNpUU4ew64rfDG5-QJQ_aem_sq-U-C4AR93qxNhA0Ti-Qw&pli=1" className="font-1 font-semibold mt-2 btn-lg btn btn-secondary">Join the campaign team</a>
                </div>
                

                <div className=" border border-primary rounded-box overflow-y-auto h-[60vh]">

                    <iframe className="w-full h-full" src="https://docs.google.com/forms/d/e/1FAIpQLSfmGXT9RAui8IToMdasmUmFnwj7CqTyBFqe2D7DKTSjFWov3A/viewform?fbclid=PAZXh0bgNhZW0CMTEAAabtUB_JQ2QUaxu3NjFpGmqT4MG5Gq3GeFjOyq2hWNpUU4ew64rfDG5-QJQ_aem_sq-U-C4AR93qxNhA0Ti-Qw&pli=1">
                        
                    </iframe>
                </div>


                </div>
                
            </div>

        </div>

        <div className="text-center my-5 font-1 font-semibold text-2xl w-4/6 mx-auto bg-base-100 p-4 rounded-box text-base-content">
            <p>Or contact me on</p>

            <div className="flex flex-row gap-1 mx-auto w-fit">
                                
                                <a href="https://www.instagram.com/anuva4smob/?hl=en" className="btn btn-lg btn-circle btn-ghost"><FaInstagram/></a>
                                <a href="https://www.tiktok.com/@anuva4smob" className="btn btn-circle btn-lg btn-ghost"><FaTiktok/></a>
                                <a href="mailto:Anuva4smob@gmail.com" className="btn btn-lg btn-circle btn-ghost"><FaEnvelope/></a>
            
                            
                        </div>
        </div>

        <Footer />
        
        
        </>
        
    )
}