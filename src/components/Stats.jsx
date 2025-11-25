import React from "react";



export default function Stats(props) {




    return (

        <div className="md:w-5/6 mx-auto grid md:grid-cols-3 grid-cols-1 gap-2 p-5">
                <div className="bg-base-200 w-full p-10 h-full text-center flex flex-col gap-2">
                    <h3 className="font-1 font-bold text-5xl">6+</h3>
                    <p className="font-1 text-xl">Bills advocated for in Annapolis </p>
                </div> 
                <div className="bg-base-200 w-full p-10 h-full text-center flex flex-col gap-2">
                    <h3 className="font-1 font-bold text-5xl">14+</h3>
                    <p className="font-1 text-xl">Advocacy organizations/groups participated in
                    </p>
                </div>                  
                <div className="bg-base-200 w-full p-10 h-full text-center flex flex-col gap-2">
                    <h3 className="font-1 font-bold text-5xl">5+</h3>
                    <p className="font-1 text-xl">Years Advocating for my peers</p>
                </div>    
            </div>
    )
}