import React, {useState, useEffect} from "react";
import Navbar from "./Navbar"
import Footer from "./Footer"
import Policy from "./Policy"

import { FaHospital } from "react-icons/fa";



export default function Platform(props) {

    
    const [currentPart, setCurrentPart] = useState(null)

    useEffect(() => {
        window.scrollTo(0,0)
    },[currentPart])






    return (


        <>
            <Navbar setIsEnglish={props.setIsEnglish} />
            {(currentPart!=null) && (
  <div className="p-3 flex flex-row items-center gap-5">
  <button onClick={(e) => {setCurrentPart(null)}} className="flex items-center flex-row gap-2 font-semibold select-none cursor-pointer link font-2">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
<path fillRule="evenodd" d="M7.28 7.72a.75.75 0 0 1 0 1.06l-2.47 2.47H21a.75.75 0 0 1 0 1.5H4.81l2.47 2.47a.75.75 0 1 1-1.06 1.06l-3.75-3.75a.75.75 0 0 1 0-1.06l3.75-3.75a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
</svg>
Back to my platform

  </button>
  
  <p className="font-2 sm:block hidden">Currently viewing: {currentPart.name}</p>
  
</div>

            )}
          
            <div className="hero h-[40vh] bg-base-300">
                <div className="hero-content flex flex-col">
                    <h1 className="font-1 text-center text-5xl sm:text-7xl font-bold">{currentPart!=null? `${currentPart.name}` : "Platform"}</h1>
                    <p className="font-2 text-2xl font-semibold">For Anu-Change</p>



                </div>
           
            </div>


            {currentPart === null ? <>
            
                <section>
        <div className="my-10 p-1">
                <p className="text-center font-2 font-extrabold text-2xl">My platform is very simple, get things done. </p>
                <p className="text-center font-1">Click on any policy pillar to delve into my ideas</p>
            </div>

            <div className="select-none !text-base-100 w-4/6 mb-10 mx-auto grid sm:grid-cols-3 items-center justify-items-center gap-10 gap-y-10">
                
                <div onClick={(e) => {
                    console.log("yippee");
                    setCurrentPart(() => {return {
                        name: "Safety & Necessities",
                        description: "To enhance student well-being, schools should implement menstrual hygiene dispensers and ensure access to Narcan and fentanyl test strips, allowing for anonymous usage and consistent stock availability. Additionally, improving school safety requires reducing the student-to-security guard ratio while providing enhanced training for security personnel. These measures aim to create a supportive environment that addresses both health and safety concerns. By prioritizing these resources, schools can foster a safer and more inclusive atmosphere for all students.",
                        bulletPoints: [{
                            mainText: "Menstrual Hygiene Dispensers and Access to Narcan/Fentanyl strips: Ensure that any students can access these resources anonymously and that they are always stocked. ",
                            explaination: "Implementing menstrual hygiene dispensers and ensuring access to Narcan and fentanyl strips in schools promotes a healthier and safer environment for all students, addressing critical health needs while reducing stigma around these issues. By providing these resources anonymously and reliably, schools can empower students to take care of their health and well-being without fear of judgment.",
            
                        },{
                            mainText: "Decrease the student-to-security guard ratio and provide additional training to improve students' safety. ",
                            explaination: "To enhance student safety, it's essential to reduce the student-to-security guard ratio, ensuring more attentive supervision and support. By increasing the number of security personnel on campus, students will feel more secure and protected. Additionally, providing comprehensive training for security staff will equip them with the skills necessary to effectively handle various situations. Together, these measures will create a safer educational environment for all students.",
            
                        }
                        ]
            
                    }})
                }} className="w-full cursor-pointer hover:scale-105 transition-all bg-accent text-accent-content h-90 flex flex-row align-center justify-center p-10">
                    <div className="flex flex-col items-center align-center justify-center">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-24">
  <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
</svg>

<h2 className="font-2  text-2xl font-extrabold mt-2 text-center">
Safety & Necessities
</h2>
                    </div>
                

                </div>

                <div  onClick={(e) => {
                    console.log("yippee");
                    setCurrentPart(() => {return {
                        name: "Mental Health",
                        description: "The policy advocates for improving mental health resources in schools by ensuring every school has a psychologist and maintaining an acceptable student-to-counselor ratio. It also proposes implementing 'Wellness Periods' - dedicated time each week for students to catch up on work and speak with their teachers.",
                        bulletPoints: [{
                            mainText: "Advocate for a psychologist in every school as well as an acceptable student-to-counselor ratio.",
                            explaination: "Having a psychologist in every school would provide immediate professional support for students experiencing mental health challenges, allowing for earlier intervention before issues escalate. Maintaining an acceptable student-to-counselor ratio ensures these professionals have adequate time to build relationships with students and provide meaningful support rather than being overwhelmed by caseloads too large to effectively manage.",
            
                        },{
                            mainText: "A period of time every week when students can catch up on work and speak to their teachers.",
                            explaination: "Dedicated weekly wellness periods would give students structured breathing room in their schedules to address academic concerns and reduce stress by preventing work from piling up. These periods also create regular opportunities for one-on-one interactions with teachers, fostering stronger student-teacher relationships and ensuring students can receive personalized guidance before small academic struggles develop into major obstacles.",
            
                        }
                        ]
            
                    }})
                }} className="w-full cursor-pointer bg-primary hover:scale-105 transition-all text-accent-content h-90 flex flex-row align-center justify-center p-10">
                    <div className="flex flex-col items-center align-center justify-center">

                        <FaHospital className="size-24" />
            <h2 className="font-2  text-2xl font-extrabold mt-2 ">Mental Health</h2>
                    </div>
                

                </div>


                <div onClick={(e) => {
                    console.log("yippee");
                    setCurrentPart(() => {return {
                        name: "Infrastructure",
                        description: "School infrastructure improvements must address both cleanliness standards and bathroom accessibility to create a healthy learning environment. Setting comprehensive cleaning regulations with clear guidelines would prevent serious health hazards like rat and cockroach infestations and harmful mold growth that can compromise student wellbeing. The policy further advocates for ensuring at least one bathroom per floor remains unlocked and fully equipped with doors, providing students with reliable access to basic sanitary facilities. These fundamental infrastructure changes represent essential investments in student dignity, physical health, and the overall quality of the educational environment.",
                        bulletPoints: [    
                            {
                                mainText: "Setting clear guidelines for cleaning to prevent the issues of rats, cockroaches, and mold.",
                                explaination: "Clear guidelines for cleaning would establish consistent standards and accountability for maintenance staff to follow, ensuring regular and thorough sanitization of all school spaces. By implementing and enforcing these cleaning protocols, schools can effectively prevent pest infestations and mold growth that negatively impact student health and create distracting, uncomfortable learning environments."
                            },
                            {
                                mainText: "At the very least, one bathroom per floor should be unlocked, with doors.",
                                explaination: "Ensuring at least one bathroom per floor is unlocked with functional doors would provide students with reliable access to necessary facilities, reducing anxiety and the time spent searching for available restrooms. This basic accommodation acknowledges students' fundamental physiological needs and demonstrates respect for their dignity, allowing them to focus on learning rather than being distracted by concerns about accessing essential facilities."
                            }
                        
                        ]
            
                    }})
                }}  className="w-full cursor-pointer bg-secondary hover:scale-105 transition-all text-accent-content h-90 flex flex-row align-center justify-center p-10">
                    <div className="flex flex-col items-center align-center justify-center">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-24">
  <path fillRule="evenodd" d="M3 2.25a.75.75 0 0 0 0 1.5v16.5h-.75a.75.75 0 0 0 0 1.5H15v-18a.75.75 0 0 0 0-1.5H3ZM6.75 19.5v-2.25a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-.75.75h-3a.75.75 0 0 1-.75-.75ZM6 6.75A.75.75 0 0 1 6.75 6h.75a.75.75 0 0 1 0 1.5h-.75A.75.75 0 0 1 6 6.75ZM6.75 9a.75.75 0 0 0 0 1.5h.75a.75.75 0 0 0 0-1.5h-.75ZM6 12.75a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75ZM10.5 6a.75.75 0 0 0 0 1.5h.75a.75.75 0 0 0 0-1.5h-.75Zm-.75 3.75A.75.75 0 0 1 10.5 9h.75a.75.75 0 0 1 0 1.5h-.75a.75.75 0 0 1-.75-.75ZM10.5 12a.75.75 0 0 0 0 1.5h.75a.75.75 0 0 0 0-1.5h-.75ZM16.5 6.75v15h5.25a.75.75 0 0 0 0-1.5H21v-12a.75.75 0 0 0 0-1.5h-4.5Zm1.5 4.5a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Zm.75 2.25a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75h-.008ZM18 17.25a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75v-.008Z" clipRule="evenodd" />
</svg>

<h2 className="font-2  text-2xl font-extrabold mt-2 ">Infrastructure</h2>
                    </div>
                

                </div>

                <div onClick={(e) => {
                    console.log("yippee");
                    setCurrentPart(() => {return {
                        name: "Education",
                        description: "Academic opportunity initiatives must focus on maintaining financial accessibility while expanding course flexibility for all students. A critical priority is ensuring that Advanced Placement, International Baccalaureate, and Dual Enrollment fees remain at zero dollars, eliminating financial barriers that might otherwise prevent qualified students from accessing college-level coursework. The policy also advocates for empowering students to create personalized electives tailored to their interests and career goals, fostering innovation and student agency in education. Additionally, the proposal aims to democratize access to non-program classes by allowing students to take specialized courses regardless of which school they attend, ensuring educational opportunities are equitably distributed across the district.",
                        bulletPoints: [    
                            {
                                mainText: "Making sure AP, IB, and Dual Enrollment fees all stay at $0",
                                explaination: "Eliminating fees for AP, IB, and Dual Enrollment courses removes significant financial barriers that prevent many academically capable students from accessing college-level coursework and earning credits. This cost-free approach ensures that advanced educational opportunities are distributed based on academic merit rather than family income, increasing participation rates among low-income students and helping more diverse students develop college readiness while reducing their future higher education costs."
                            },
                            {
                                mainText: "Advocate so any student can create their own elective and take non-program classes no matter where they go to school.",
                                explaination: "Allowing students to create their own electives and access non-program classes regardless of their school location would dramatically expand educational opportunities, enabling students to pursue their unique interests and develop specialized skills not available in traditional curricula. This personalized approach to education would increase student engagement and motivation by connecting coursework to individual passions, while simultaneously creating more equitable access to specialized learning across all schools in the district, regardless of neighborhood or socioeconomic factors."
                            }
                        
                        ]
            
                    }})
                }} className="w-full cursor-pointer bg-primary hover:scale-105 transition-all text-accent-content h-90 flex flex-row align-center justify-center p-10">
                    <div className="flex flex-col items-center align-center justify-center">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-24">
  <path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z" />
  <path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.607 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z" />
  <path d="M4.462 19.462c.42-.419.753-.89 1-1.395.453.214.902.435 1.347.662a6.742 6.742 0 0 1-1.286 1.794.75.75 0 0 1-1.06-1.06Z" />
</svg>


            <h2 className="font-2 text-2xl font-extrabold mt-2">Education</h2>
                    </div>
                

                </div>


                <div onClick={(e) => {
                    console.log("yippee");
                    setCurrentPart(() => {return {
                        name: "Representation",
                        description: "The proposed student governance initiative aims to significantly expand the Student Member of the Board (SMOB) Advisory Council while implementing a complementary reporting system for school issues. By making the SMOB Advisory Council the largest of its kind with representatives from every high school and middle school, the policy would ensure comprehensive student representation across the entire school system. This inclusive approach would be strengthened by the creation of an anonymous reporting system, allowing any student to confidentially document problems they encounter in their educational environment without fear of identification. Together, these complementary measures would create a robust framework for student advocacy, combining structured representation through the council with grassroots input through the reporting system to identify and address student concerns at all levels of the educational experience.",
                        bulletPoints: [    
                            {
                                mainText: "Make my SMOB Advisory Council the largest with students from every HS & MS.",
                                explaination: "Creating the largest SMOB Advisory Council with representatives from every high school and middle school would ensure that student perspectives from across the entire district are incorporated into educational decision-making processes. This comprehensive representation would provide decision-makers with authentic insights into diverse student experiences, allowing policies to be crafted with consideration for the varied needs of students from different backgrounds, communities, and academic environments."
                            },
                            {
                                mainText: "Create a form where any student can anonymously report any issue that they face in their schools.",
                                explaination: "Implementing an anonymous reporting system would empower students to safely flag concerns about bullying, harassment, unsafe conditions, or other issues without fear of potential retaliation or social consequences. This protected channel of communication would help administrators identify and address problems that might otherwise remain hidden, creating a more responsive school environment where students know their voices matter and their concerns will be taken seriously."
                            }
                        
                        ]
            
                    }})
                }}  className="w-full cursor-pointer bg-primary hover:scale-105 transition-all text-accent-content h-90 flex flex-row align-center justify-center p-10">
                    <div className="flex flex-col items-center align-center justify-center">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-24">
  <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z" clipRule="evenodd" />
  <path d="M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z" />
</svg>

            <h2 className="font-2 text-2xl font-extrabold mt-2">Representation</h2>
                    </div>
                

                </div>
                
                
                
            </div>



        </section>
            </> : 
            <Policy current={currentPart} />
            
            
            }


            

     

            <Footer />
        </>

    )
}