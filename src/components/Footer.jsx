import React from "react";
import { FaInstagram, FaTiktok, FaEnvelope } from "react-icons/fa";


export default function Footer(props) {






    return (

        <>
         
            
       

            <div className="footer flex flex-row bg-neutral text-neutral-content  p-10 ">
                <nav>
                    <p className="font-1 text-lg">Anuva Maloo,<br/> Candidate for the 48th Member of the MCPS Board of Education</p>
                
                    <div className="flex flex-row gap-1">
                    
                    <a href="https://www.instagram.com/anuva4smob/?hl=en" className="btn btn-circle btn-ghost"><FaInstagram/></a>
                    <a href="https://www.tiktok.com/@anuva4smob" className="btn btn-circle btn-ghost"><FaTiktok/></a>
                    <a href="mailto:Anuva4smob@gmail.com" className="btn btn-circle btn-ghost"><FaEnvelope/></a>

                
            </div>
                </nav>


                

                <nav>
               


                </nav>
            </div>

            <footer className="footer bg-neutral footer-center text-neutral-content border-t p-2">
  <aside>
    <p className="font-1"><a href="https://plastuchino.xyz/">Made with ❤️ as a Hernandez Production</a></p>
  </aside>
</footer>
        
        
        
        
        </>
    )
}