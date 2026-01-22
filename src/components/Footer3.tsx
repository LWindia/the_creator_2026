import React from "react";
import Image from "next/image";

const Footer3 = ()=>{
    
    return (
        <>
        <div className="w-full  h-full mx-auto ">
                <Image 
                    className="w-full h-auto" 
                    src="/assets/footerImage.jpg" 
                    alt="Footer"
                    width={1920}
                    height={400}
                    priority={false}
                />
        </div>
        
        </>
    )

}

export default Footer3;