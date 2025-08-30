import { SelectedPage, type CommonProps, type OurClassType } from "../types/types"
import image1 from "../assets/image1.png"
import image2 from "../assets/image2.png"
import image3 from "../assets/image3.png"
import image4 from "../assets/image4.png"
import image5 from "../assets/image5.png"
import image6 from "../assets/image6.png"
import { motion } from "framer-motion"
import OurClassBoxs from "./OurClassBoxs"



const ourClasses:Array <OurClassType> = [
    {
        name:"Weight Training Classes",
        description :"Build strength and sculpt your body with our guided weight training sessions designed for all fitness levels.",
        image:image1
    },
    {
        name:"Fitness Classes",
        description :"Boost your stamina and overall health through dynamic workouts that keep you active, energized, and motivated.",
        image:image2
    },
    {
        name:"Adventure Classes",
        description :"",
        image:image3
    },
    {
        name:" Training Classes",
        description :"Personalized training programs crafted to help you achieve your unique fitness goals with expert guidance.",
        image:image4
    },
    {
        name:"Ab Core Classes",
        description :"",
        image:image5
    },
    {
        name:"Yoga Classes",
        description :"Find balance, flexibility, and inner peace through calming yoga sessions that rejuvenate body and mind.",
        image:image6
    },
    
]


const OurClasses = ({setSelectedPage}:CommonProps) => {
  return (
   <section id="ourclasses" className="w-full bg-gray-100 py-10 font-montserrat " >
    <motion.div onViewportEnter={()=>setSelectedPage(SelectedPage.OurClasses)}>
     <div className="mx-auto w-5/6">
      <h1 className=" basis-3/5  text-2xl font-bold ">OUR CLASSES</h1>
      <p className="py-5">Our classes are designed to help you achieve your fitness goals in a fun, motivating, and supportive environment. From strength training and cardio workouts to yoga and dance sessions, we offer a wide variety of programs to suit every fitness level. Whether you’re just starting your journey or looking to push your limits, our expert trainers are here to guide and inspire you every step of the way.</p>  
     </div>

     <div className="mt-10 h-[353px] w-full overflow-x-auto overflow-y-hidden">
     <ul className="w-[2800px] whitespace-nowrap">
      {ourClasses.map((item :OurClassType,index)=>(
       
       <OurClassBoxs
       key={`${item.name}-${index}`}
       name={item.name}
       description={item.description}
       image={item.image}/>

      ))

      }
     </ul>
     </div>
    </motion.div>
   </section>
  )
}

export default OurClasses
