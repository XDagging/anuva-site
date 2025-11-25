import React from "react";
import Navbar from "./Navbar"
import Stats from "./Stats"
import Footer from "./Footer"
// import picOne from "./picExperienceOne.jpg"
// import picTwo from "./picExperienceTwo.png"

export default function Experience(props) {



    return (

        <>
        
        <Navbar setIsEnglish={props.setIsEnglish} />


        <div className="hero h-[40vh] bg-base-300">
            <h1 className="font-1 text-6xl sm:text-7xl font-bold text-center">My Experience</h1>
        </div>
        <Stats />

        <div className="sm:w-5/6 sm:mx-auto sm:grid flex flex-col sm:grid-cols-2 gap-4 ">
                    <div className="w-full bg-base-100 p-4 rounded-t-lg ">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/IMG_2668.jpg"}></img>
                        </div>
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            <div className="badge badge-success font-1">40+ members</div>
                            <div className="badge badge-outline font-1">3k+ people represented</div>
                            <div className="badge badge-outline font-1">Active</div>
                        </div>
                        
                        <p className="font-1 font-bold">Blair Class of 2026 SGA President</p>
                        
                        <div className="text-xs font-2">
                            August 2022 - Current
                        </div>
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">Currently serve as Blair’s class president, for the past 3 years I have hosted a student council with 50+ active members and weekly meetings dedicated to ensuring our grade’s voice is heard.</p>
                        </div>
                        <a href="https://www.instagram.com/mbhs_26/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>
            

                    <div className="w-full bg-base-100 p-4 rounded-t-lg">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/picExperienceTwo.png"}></img>
                        </div>
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            <div className="badge badge-success font-1">1 Year</div>
                            <div className="badge badge-outline font-1">50+ Policies</div>
                            <div className="badge badge-outline font-1">Current</div>
                        </div>
                        
                        <p className="font-1 font-bold">Policy Deputy for SMOB Advisory Council</p>
                        
                        <div className="text-xs font-2">
                            June 2023 - June 2024
                        </div>
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">Worked with previous SMOB, Sami Saeed on his SAC by contributing ideas on behalf of his policies. </p>
                        </div>
                        <a href="https://www.instagram.com/mcpssac/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>
            




                    <div className="w-full bg-base-100 p-4 rounded-t-lg ">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/IMG_6518.jpg"}></img>
                        </div>
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            {/* <div className="badge badge-success font-1">?+ Years</div> */}
                            <div className="badge badge-outline font-1">160k people impacted</div>
                            <div className="badge badge-outline font-1">Current</div>
                        </div>
                        
                        <p className="font-1 font-bold">Montgomery County Regional SGA Leadership Academy Coordinator</p>
                        
                        {/* <div className="text-xs font-2">
                            ??? - Current
                        </div> */}
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">An organization dedicated to uniting students from every school within MoCo. I organize workshops on public speaking, leadership, presentation habits, etc. </p>
                        </div>
                        <a href="https://www.mcrsga.com/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>
            



                    <div className="w-full bg-base-100 p-4 rounded-t-lg">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/NDAC.png"}></img>
                        </div>
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            {/* <div className="badge badge-success font-1">?+ Years</div> */}
                            <div className="badge badge-outline font-1">80+ Members</div>
                            <div className="badge badge-outline font-1">Current</div>
                        </div>
                        
                        <p className="font-1 font-bold">Founder of NEC and DCC Advocacy Coalition</p>
                        
                        <div className="text-xs font-2">
                            Current
                        </div>
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">NDAC is an organization with 80+ active members dedicated to creating change and representing the DCC and NEC community. 
I have testified to the board of education multiple times on behalf of NDAC and the opportunity gap.
I have worked closely on proposals to the BOE with past vice president of the BOE Ms. Lynne Harris and Ms. Laura Stewart.
</p>
                        </div>
                        <a href="https://www.instagram.com/dcc.nec/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>







                    <div className="w-full bg-base-100 p-4 rounded-t-lg">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/IMG_2309.PNG"}></img>
                        </div>
                        {/* <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            <div className="badge badge-success font-1">?+ Years</div>
                            <div className="badge badge-outline font-1">?+ Members</div>
                            <div className="badge badge-outline font-1">Current</div>
                        </div> */}
                        
                        <p className="font-1 font-bold">Lynnternship</p>
                        
                        <div className="text-xs font-2">
                            June 2024 - August 2024
                        </div>
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">Worked for Lynne Harris and her county-wide internship.
</p>
                        </div>
                        <a href="https://www.instagram.com/lynneternship/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>

                    
                    
                    
                    
                    <div className="w-full bg-base-100 p-4 rounded-t-lg">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/IMG_5498.jpg"}></img>
                        </div>
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            {/* <div className="badge badge-success font-1">?+ Years</div>
                            <div className="badge badge-outline font-1">?+ Members</div> */}
                            <div className="badge badge-outline font-1">Current</div>
                        </div>
                        
                        <p className="font-1 font-bold">Co-Founder of Blair4Change</p>
                        
                        {/* <div className="text-xs font-2">
                            ??? - ???
                        </div> */}
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">A non-profit branch of MoCo4change dedicated to helping its paent organization and its own projects. Hosted weekly meetings with 50+ registered members on representation and equality throughout the county. 
</p>
                        </div>
                        <a href="https://www.instagram.com/blair.4.change/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>




                    <div className="w-full bg-base-100 p-4 rounded-t-lg">
                        <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={"https://anuva-img.s3.us-east-1.amazonaws.com/components/IMG_6820.jpg"}></img>
                        </div>
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            {/* <div className="badge badge-success font-1">?+ Years</div>
                            <div className="badge badge-outline font-1">?+ Members</div> */}
                            <div className="badge badge-outline font-1">Current</div>
                        </div>
                        
                        <p className="font-1 font-bold">MoCo4Change Member Outreach Director</p>
                        
                        {/* <div className="text-xs font-2">
                            ??? - ???
                        </div> */}
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">An organization dedicated to addressing the hardships and problems throughout the county

</p>
                        </div>
                        <a href="https://www.mocoforchange.org/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>
            



                    <div className="w-full bg-base-100 p-4 rounded-t-lg">
                        {/* <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={""}></img>
                        </div> */}
                        <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold">
                            {/* <div className="badge badge-success font-1">?+ Years</div>
                            <div className="badge badge-outline font-1">?+ Articles</div> */}
                            <div className="badge badge-outline font-1">Current</div>
                        </div>
                        
                        <p className="font-1 font-bold">Editor for SCO</p>
                        
                        <div className="text-xs font-2">
                            Current
                        </div>
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">Blairs award-winning student publication, Silver Chips Online. I manage outreach, fundraisers, events, and leadership.
</p>
                        </div>
                        <a href="https://silverchips.mbhs.edu/profile/1082/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div>



                    {/* <div className="w-full bg-base-100 p-4 rounded-t-lg"> */}
                        {/* <div className="w-full h-40 border border-primary rounded-box">
                            <img className="w-full h-full rounded-box object-cover" src={""}></img>
                        </div> */}
                        {/* <div className="flex flex-row flex-wrap gap-1 mt-2 font-semibold"> */}
                            {/* <div className="badge badge-success font-1">?+ Years</div>
                            <div className="badge badge-outline font-1">?+ Articles</div> */}
                            {/* <div className="badge badge-outline font-1">Current</div>
                        </div> */}
                        
                        {/* <p className="font-1 font-bold">MASC certified</p>
                        
                        <div className="text-xs font-2">
                            Current
                        </div>
                        <div className="bg-base-200 mt-2 px-4 py-2 text-sm rounded-sm">
                            <p className="font-1">Blairs award-winning student publication, Silver Chips Online. I manage outreach, fundraisers, events, and leadership.
</p>
                        </div>
                        <a href="https://silverchips.mbhs.edu/profile/1082/" className="btn btn-primary font-1 text-lg btn-outline w-full mt-2">
                            <p>View Impact</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" clipRule="evenodd" />
  <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
</svg>

                        </a>
                    </div> */}
            




            <div className="col-span-2 bg-neutral text-neutral-content rounded my-2 m-1 p-5 text-center">
                <h1 className="font-1 font-bold text-4xl">Next Experience?</h1>
                <p className="font-2">Your 48th Student Member of the Board</p>
                

            </div>



            
        </div>

        <Footer />
        
        
        
        
        </>

    )
}