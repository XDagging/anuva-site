import React from "react";



export default function Policy(props) {



    // name: "Construction",
    // description: "I want to make things waayy better, in particular in this area.",
    // bulletPoints: [{
    //     mainText: "Lets reconstruct the way people interact with goods and services",
    //     explaination: "yay",

    // }]



    return (

        <>
        
        <div className="sm:w-4/6 sm:mx-0 mx-1 sm:mx-auto p-4 bg-base-200 my-5 rounded-box border-2 border-secondary ">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-neutral">
  <path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625ZM7.5 15a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 7.5 15Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H8.25Z" clipRule="evenodd" />
  <path d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
</svg>
            
            
            <div className="mt-4">

            <p className="font-1 text-2xl font-bold flex flex-row items-center align-center gap-2">
Overview</p>

            <div className="mt-1 font-2 text-lg">
                {props.current.description}
            </div>

            </div>
            

        </div>

        <div className="sm:w-4/6 mx-1 sm:mx-auto border-2  p-4 bg-base-100 border-neutral font-1  rounded-box mb-5">
            <p className="text-xl font-bold">Policy Specifics:</p>

            <div>


                <ul className="">
                {props.current.bulletPoints.map((point,i) => (
                    
                    <li key={i} className=" font-2 my-5">
                        <p className="text-lg font-bold">{point.mainText}</p>

                        <div className="p-3 bg-accent rounded-box my-2 ">
                        

                            <p className="font-2 mt-1 font-bold">Why?</p>

                            <p className="font-2">{point.explaination}</p>
                        </div>
                        
                        
                        </li>
                    

                ))}

                </ul>

                



            </div>


        </div>
        
        
        </>
    )
}