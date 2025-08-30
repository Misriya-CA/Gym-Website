import { SelectedPage, type CommonProps } from "../types/types"
import HomePageText from '../assets/HomePageText.png' 
import HomePageGraphic from '../assets/HomePageGraphic.png'
import SponsorRedBull from '../assets/SponsorRedBull.png'
import SponsorForbes from '../assets/SponsorForbes.png'
import SponsorFortune from '../assets/SponsorFortune.png'
import ActionButton from "./ActionButton"
import AnchorLink from "react-anchor-link-smooth-scroll"
import { motion } from "framer-motion"
 


const Home = ({setSelectedPage}:CommonProps) => {
    
  return (
   <section id="home" className="gap-16 bg-gray-100 py-10 font-montserrat">

   {/* Image and Main Header */}

   < motion.div className="mx-auto w-5/6 items-center justify-center min-[1060px]:flex min-[1060px]:h-5/6"
   onViewportEnter={()=>setSelectedPage(SelectedPage.Home)}>

    {/* Main Header */}

    <div className="z-10 mt-32 min-[1060px]:basis-3/5 ">
        {/* Headings */}
        <motion.div className="min-[1060px]:-mt-10" 
        initial="hidden" 
        whileInView="visible" 
        viewport={{once:true, amount:0.5}} 
        transition={{duration:0.5}} 
        variants={{hidden:{opacity:0, x:-100},visible:{opacity:1,x:0}}} >
           
            <div>
                <img src={HomePageText} alt="home-page-text" />
            </div>
            

            <p className="mt-6 text-lg text-gray-700">
            Unrivaled Training. Unstoppable You.
             Push beyond limits with workouts that challenge and transform your body...<br/>
             Begin Your Journey Now. 
             </p>
        </motion.div>
     {/* Actions */}
     <motion.div className="mt-8 flex items-center gap-8 min-[1060px]:flex-row" 
        initial="hidden" 
        whileInView="visible" 
        viewport={{once:true, amount:0.5}} 
        transition={{delay:0.2, duration:0.5}} 
        variants={{hidden:{opacity:0, x:-100},visible:{opacity:1,x:0}}}
         >
        <ActionButton setSelectedPage={setSelectedPage}>
          Join Now
        </ActionButton>
        <AnchorLink className="text-sm font-bold text-red-800 underline hover:text-red-300"
        onClick={()=>setSelectedPage(SelectedPage.ContactUs)}
        href={`#${SelectedPage.ContactUs}`}
        >
        <p>Learn More</p>
        </AnchorLink>
     </motion.div>

    </div>

    {/* Image */}
     <div className="flex justify-center mt-5 min-[1060px]:mt-20">
        <img src={HomePageGraphic} alt="home-page-graphic" className="max-w-[400px] min-[1060px]: max-w-[]" />
     </div>

   </motion.div>

  {/* Sponsors */}

  <div className="hidden min-[1060px]:block h-[100px] w-full bg-red-100 mt-10 ">
    <div className=" mx-auto w-5/6 h-full">
        <div className="flex h-full items-center justify-around gap-8 ">
            <img src={SponsorRedBull} alt="redbull-sponsor" />
            <img src={SponsorForbes} alt="forbes-sponsor" />
            <img src={SponsorFortune} alt="fortune-sponsor" />
        </div>
    </div>
  </div>
   </section>
  )
}

export default Home
