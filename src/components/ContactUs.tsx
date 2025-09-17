
import { SelectedPage, type CommonProps } from "../types/types"
import ContactUsPageGraphic from "../assets/ContactUsPageGraphic.png"
import { motion } from "framer-motion"
import toast from "react-hot-toast"
import { useState } from "react"




const ContactUs = ({setSelectedPage}:CommonProps) => {
    const[email,setEmail] = useState("")
    const [error,setError] = useState("")


   const handleSubmit = (e:React.FormEvent)=>{
    e.preventDefault();

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailPattern.test(email)){
      setError("Please enter a valid email address")
      return
    }

    setError("")
    toast.success("Message Sent Successfully!")
   }


  return (
    <section id="contact" className="mx-auto w-5/6 pt-24 pb-64 font-montserrat">
    <motion.div onViewportEnter={()=>setSelectedPage(SelectedPage.ContactUs)}>
    <div className="min-[1060px]:w-3/5">
    <h1 className=" basis-3/5  text-2xl font-bold ">
    <span className="text-red-800">JOIN NOW </span>
    TO GET IN SHAPE
    </h1>
    <p className="my-5">
      Take the first step toward a healthier lifestyle today. Our programs are designed 
       to help you build strength, improve endurance, and stay motivated every step of the way. 
       Join us and transform your fitness journey into a lasting success.  
    </p>
    </div>
    {/* Form and Image */}
    <div className="mt-10 flex flex-col justfy-between gap-8 min-[1060px]:flex-row">
    {/* Form */}
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5 min-[1060px]:w-1/2">
     <input type="text" placeholder="Name" className="rounded-lg bg-red-100 py-3 px-5 placeholder-gray-600" required />
     <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="email" className="rounded-lg bg-red-100 py-3 px-5 placeholder-gray-600" required />
     {error && <p className="text-red-600 text-sm">{error}</p>} 
     <textarea placeholder="Message" rows={4} className="rounded-lg bg-red-100 px-5 py-3 placeholder-gray-600" required/>

    <button type="submit" className="rounded-xl bg-yellow-400 px-5 py-3 font-montserrat text-black transition duration-300 hover:bg-yellow-500">Submit</button>
    </form>

    {/* Image */}
     <div className="mb-5 min-[1060px]:w-1/2">
        <img src={ContactUsPageGraphic} alt="contactus" />
     </div>
    </div>
     
    </motion.div>
    </section>
  )
}

export default ContactUs
