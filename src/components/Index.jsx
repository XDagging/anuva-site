import React from "react";
import { TypeAnimation } from 'react-type-animation';
import Navbar from "./Navbar"
import Footer from "./Footer"

import Stats from "./Stats"
export default function Index(props) {




    return (

        <>
            <Navbar setIsEnglish={props.setIsEnglish} />

            <div className="hero h-[80vh] w-full" style={{
                backgroundImage: `url(${"https://anuva-img.s3.us-east-1.amazonaws.com/components/ThirdPic.jpg"})`,
                objectFit: "cover",
                backgroundPosition: "50% 30%"
  }}>
    <div className="hero-overlay "></div>
                <div className="hero-content font-1">
                    <div className="text-center text-base-100 flex flex-col">
                    <p className="font-1 text-7xl font-bold">Hi! I'm Anuva</p>

<TypeAnimation
sequence={[
// Same substring at the start will only be typed out once, initially
"I'm here to represent you",
1000, // wait 1s before replacing "Mice" with "Hamsters"
"I'm here to represent your friends",
1000,
"I'm here to represent your education",
1000,
"I'm here to represent your future",
1000
]}
wrapper="span"
speed={50}
style={{ fontSize: '2em', display: 'inline-block' }}
repeat={Infinity}
/>
    <a href="/platform" className="btn w-fit mx-auto btn-lg btn-secondary mt-4 text-lg">Learn More<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v16.19l6.22-6.22a.75.75 0 1 1 1.06 1.06l-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06l6.22 6.22V3a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
</svg>
</a>

                    </div>
                

                </div>

            </div>


            <div className="w-full">

                <div className="font-1 md:w-4/6 mx-auto p-5 bg-base-100 flex md:flex-row flex-col gap-4">
                <div className="flex-1">
                <h1 className="text-3xl font-bold">Why I'm running</h1>

<p className="mt-4">
My name is Anuva Maloo. I love to swim and paint, but most of all I want to advocate for all of you. I’m running for the people who never feel supported, represented, or heard. I grew up in the NEC and now live in the DCC, I know what it’s like for our voices to not be prioritized. Where you live should not dictate the opportunities you recieve. It’s time for anu-change.
</p>


                <a href="/experience"  className="btn w-full mt-4 font-1 btn-lg text-xl btn-outline btn-secondary">My experience<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path d="M12 1.5a.75.75 0 0 1 .75.75V7.5h-1.5V2.25A.75.75 0 0 1 12 1.5ZM11.25 7.5v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z" />
</svg>
</a>

                </div>

                <div className="h-full w-full flex-1">

                    <img src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/mainPic.jpg"} className="object-cover w-full h-full md:rounded-none rounded md:max-h-none max-h-90 md:object-[50%_50%] object-[50%_20%]"  />
                    <p className="text-sm">Photo Taken by <a href="https://www.instagram.com/arjun.rao1807/?hl=en">@arjun.rao1807</a></p>
   
                </div>
                                   </div>

            </div>

            

            <div className="bg-neutral relative min-h-[50vh] p-4">
           
                <div className=" text-neutral-content font-1 md:w-4/6 mx-auto flex md:flex-row flex-col">
                <div className=" md:block hidden">
                        <img src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/SecondPic.jpg"} className="object-cover rounded md:max-h-none max-h-90" />
                        <p className="text-xs">Photo Taken by <a href="https://www.instagram.com/arjun.rao1807/?hl=en">@arjun.rao1807</a></p>
                    </div>
                    <div className="md:min-w-[75%]">

                    <p className="font-2 text-4xl font-bold ml-4 md:mt-0 mt-4">My Platform</p>
                    <div className="join join-vertical w-full">
                    <div className="collapse collapse-arrow join-item border-base-300">
    <input type="radio" name="my-accordion-4" defaultChecked />
    <div className="collapse-title text-2xl">Safety & Necessities</div>
    <div className="collapse-content ">
    <ul className="list-disc flex flex-col gap-3 text-sm ml-4">
        <li>Menstrual Hygiene Dispensers and Access to Narcan/Fentanyl strips: ensure that any students can access these resources autonomously and that they are always stocked. </li>
        <li>School Safety: decrease the student-to-security guard ratio and provide additional training to improve students' safety.	
        </li>

    </ul>

    <a href="/platform" className="btn btn-dash btn-accent mt-2 font-1">View more<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
</svg>
</a>

    </div>
    
      </div>
  <div className="collapse collapse-arrow join-item border-base-300">
    <input type="radio" name="my-accordion-4" />
    <div className="collapse-title text-2xl">Mental Health</div>
    <div className="collapse-content ">
    <ul className="list-disc flex flex-col gap-3 text-sm ml-4">
        <li>Improving Resources: advocate for a psychologist in every school as well as an acceptable student-to-counselor ratio.</li>
        <li>Wellness Periods: a period of time every week when students can catch up on work and speak to their teachers.</li>

    </ul>

    <a  href="/platform" className="btn btn-dash btn-accent mt-2 font-1">View more<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
</svg>
</a>

    </div>
      </div>
      <div className="collapse collapse-arrow join-item border-base-300">
    <input type="radio" name="my-accordion-4" />
    <div className="collapse-title text-2xl">Infrastructure</div>
    <div className="collapse-content ">
    <ul className="list-disc flex flex-col gap-3 text-sm ml-4">
        <li>Cleaning Regulations: setting clear guidelines for cleaning to prevent the issues of rats, cockroaches, and mold.</li>
        <li>Unlocking Bathrooms: at the very least, one bathroom per floor should be unlocked.</li>

    </ul>

    <a href='/platform' className="btn btn-dash btn-accent mt-2 font-1">View more<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
</svg>
</a>

    </div>
      </div>



      <div className="collapse collapse-arrow join-item border-base-300">
    <input type="radio" name="my-accordion-4" />
    <div className="collapse-title text-2xl">Education</div>
    <div className="collapse-content ">
    <ul className="list-disc flex flex-col gap-3 text-sm ml-4">
        <li>AP, IB, and Dual Enrollment fees: make sure that they all stay at $0.</li>
        <li>Electives and non-program classes: advocate so any student can create their own elective and take non-program classes no matter where they go to school.</li>

    </ul>

    <a href="/platform"  className="btn btn-dash btn-accent mt-2 font-1">View more<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
</svg>
</a>

    </div>
      </div>


      <div className="collapse collapse-arrow join-item border-base-300">
    <input type="radio" name="my-accordion-4" />
    <div className="collapse-title text-2xl">Representation </div>
    <div className="collapse-content ">
    <ul className="list-disc flex flex-col gap-3 text-sm ml-4">
        <li>My SMOB Advisory Council: make it the biggest ever with students from every HS & MS.</li>
        <li>Anonymous Reporting System: create a form where any student can anonymously report any issue that they face in their schools.</li>

    </ul>

    <a href="/platform" className="btn btn-dash btn-accent mt-2 font-1">View more<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
</svg>
</a>

    </div>
      </div>
</div>

                    </div>

                   
                    


                </div>
            </div>



            <Stats />


            
            

            <Footer />



        
        
        
        </>

    )
}