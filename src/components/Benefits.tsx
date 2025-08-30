import { motion } from "framer-motion"
import type { CommonProps } from "../types/types"
import { SelectedPage } from "../types/types"
import { AcademicCapIcon, HomeModernIcon, UserGroupIcon } from "@heroicons/react/16/solid"
import type { BenefitType } from "../types/types"
import BenefitBoxs from "./BenefitBoxs"
import AbstractWaves from "../assets/AbstractWaves.png"
import ActionButton from "./ActionButton"
import BenefitPageGraphic from "../assets/BenefitsPageGraphic.png"



const benefits:Array<BenefitType> = [
    {
        icon:<HomeModernIcon className="h-6 w-6"/>,
        title:"State of the Art Facilities",
        description:"Train in a world-class environment equipped with the latest fitness machines, spacious workout zones, and modern amenities. Our facilities are designed to give you the perfect balance of comfort, safety, and motivation to achieve your goals."
    },
    {
        icon:<UserGroupIcon className="h-6 w-6"/>,
        title:"100's of Classes",
        description:"From strength training and yoga to HIIT and dance workouts, we offer a wide variety of classes to keep your fitness journey exciting and engaging. No matter your fitness level, there’s always a class that fits your lifestyle."
    },
    {
        icon:<AcademicCapIcon className="h-6 w-6"/>,
        title:"Expert and Pro Trainers",
        description:"Our certified trainers bring years of experience and expertise to help you train smarter and safer. With personalized guidance and continuous motivation, they ensure that you reach your maximum potential."
    },
]



const Benefits = ({setSelectedPage}:CommonProps) => {
  return (
    <section id="benefits" className="mx-auto min-h-full w-5/6 py-20 font-montserrat">
     <motion.div onViewportEnter={()=>setSelectedPage(SelectedPage.Benefits)} >
        {/* Header */}
      <div>
        <h1 className="basis-3/5  text-2xl font-bold whitespace-nowrap" >
        MORE THAN JUST GYM</h1>
        <p className="my-5  font-montserrat ">We help you build strength, confidence, and discipline with expert guidance and world-class equipment.From customized training plans to supportive coaches, we ensure every workout brings you closer to your goals.</p>
      </div>

     {/* Benefits */}

     <div className="mt-5 flex flex-col items-center gap-8   min-[1060px]:flex-row  min-[1060px]: justify-between ">
     {benefits.map((benefit:BenefitType)=>(
       <BenefitBoxs
        key={benefit.title}
        icon={benefit.icon}
        title = {benefit.title}
        description = {benefit.description}
        setSelectedPage= {setSelectedPage}/>
     ))}
     </div>

     {/* Graphics and Description */}

     <div className="mt-10 items-center justify-between gap-20 min-[1060px]:flex" >
        
        {/* Graphic */}
        <div className="">
        <img src={BenefitPageGraphic} alt="benefit-page-graphic" className="w-[300px] mx-auto min-[1060px]:w-[800px]"/>
        
         </div>
        {/* Description */}
        <div>
            {/* Title */}
            <div className="mt-10">
                <img src={AbstractWaves} alt="abstract-waves" />
             <div className="">
              <h1 className=" basis-3/5 font-montserrat text-2xl font-bold ">
              MILLIONS OF HAPPY MEMBERS GETTING {" "} 
              <span className="text-red-800">FIT.</span></h1>
             </div>
            </div>

            {/* Descript */}
            <div className="font-montserrat">
                <p className="my-5">
                  At EvoGym, fitness isn’t just about lifting weights — it’s about unlocking your full potential. With cutting-edge facilities, expert trainers, and a motivating environment, we’ve helped millions of members transform their health, strength, and confidence.  
                </p>
                <p className="mb-5">
                   Whether you’re here to push past limits, join energizing group classes, or simply build a healthier lifestyle, EvoGym gives you everything you need. Our community-driven approach ensures that every member feels supported, challenged, and inspired to keep moving forward. 
                </p>
            </div>

           {/* Button  */}
           <div>
            
            <div>
                <ActionButton setSelectedPage={setSelectedPage}>
                 Join Now
                </ActionButton>
            </div>
           </div>

        </div>
     </div>
     </motion.div>
    </section>
  )
}

export default Benefits
