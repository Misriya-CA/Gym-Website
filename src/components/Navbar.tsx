import { useState } from "react"
import Logo from '../assets/Logo.png'
import Link from './Link';
import type { NavProps } from '../types/types';
import { Menu, X } from 'lucide-react';
import ActionButton from "./ActionButton";




const Navbar = ({isTopOfPage ,selectedPage,setSelectedPage}:NavProps) => {
    const flexBetween = 'flex items-center justify-between';
    const [isMenuToggled,setIsMenuToggled] = useState <boolean>(false)
    const navbarBackground = isTopOfPage ? "" : "bg-red-100 drop-shadow"
  return (
    <div
    className= {` ${navbarBackground} ${flexBetween} fixed top-0 z-30 w-full py-4 `}>
        <div className = {`${flexBetween} mx-auto w-5/6`}>
        <div className={`${flexBetween} w-full `}>
         {/*Left Side */}
         <img src={Logo} alt="logo" />

         {/*Right Side */}
         <div className= {`${flexBetween} font-montserrat gap-30 text-red-800`}>
            <div className={`${flexBetween} gap-8 text-sm hidden min-[1060px]:flex `}  >
              <Link page='Home' selectedPage={selectedPage} setSelectedPage={setSelectedPage}/>
              <Link page='Benefits' selectedPage={selectedPage} setSelectedPage={setSelectedPage}/>
              <Link page='Our Classes' selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
              <Link page='Contact' selectedPage={selectedPage} setSelectedPage={setSelectedPage} />

            </div>
            <div className= {`${flexBetween} gap-8 hidden min-[1060px]:flex`}>
             <p>Sign In</p>
             <ActionButton setSelectedPage={setSelectedPage}>Become a Member</ActionButton>
            </div>
         </div>

        {/* toggle */}

        <div className='min-[1060px]:hidden'>
          <button className='rounded-full bg-yellow-400 p-2'
          onClick={()=>setIsMenuToggled(!isMenuToggled)}
          >
          <Menu className='h-6 w-6 text-white' />
          </button>
        </div>
        </div>
        </div>
      


{/* //Mobile Menu */}

    {isMenuToggled && (
      <div className="fixed right-0 bottom-0 z-40 h-full w-[300px] bg-amber-200 drop-shadow-xl min-[1060px]:hidden">
        {/* close icon */}
        <div className="flex justify-end p-12">
           <button onClick={()=>setIsMenuToggled(!isMenuToggled)}>
           <X className="h-6 w-6 text-gray-400"/>
           </button>
        </div>

      {/* Menu List */}

       <div className="ml-[33%] flex flex-col gap-10 text-2xl">
        <Link page='Home' selectedPage={selectedPage} setSelectedPage={setSelectedPage}/>
        <Link page='Benefits' selectedPage={selectedPage} setSelectedPage={setSelectedPage}/>
        <Link page='Our Classes'selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
        <Link page='Contact' selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
       </div>

      </div>

    )}
    </div>
  
  )
}

export default Navbar


