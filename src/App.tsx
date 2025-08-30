import {  useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import { SelectedPage } from "./types/types"
import Home from "./components/Home"
import Benefits from "./components/Benefits"
import OurClasses from "./components/OurClasses"
import ContactUs from "./components/ContactUs"
import { Toaster } from "react-hot-toast"




function App() {
  const [selectedPage , setSelectedPage] = useState<SelectedPage>(SelectedPage.Home)
  const [isTopOfPage , setIsTopOfPage] = useState<boolean>(true)

  useEffect(()=>{
    const handleScroll = ()=>{
      if(window.scrollY === 0){
        setIsTopOfPage(true);
        setSelectedPage(SelectedPage.Home)
      }
      if(window.scrollY !== 0){
        setIsTopOfPage(false)
      }
    }
    window.addEventListener("scroll",handleScroll)
  },[])
  
  return (
    <div className="">
     <Navbar
     isTopOfPage = {isTopOfPage} 
     selectedPage={selectedPage}
     setSelectedPage={setSelectedPage} />

     <Home  setSelectedPage={setSelectedPage}/>
     <Benefits  setSelectedPage={setSelectedPage}/>
     <OurClasses setSelectedPage={setSelectedPage}/>
     <ContactUs setSelectedPage={setSelectedPage}/>

     <Toaster position="top-center" reverseOrder={false}/>
    </div>
  )
}

export default App
