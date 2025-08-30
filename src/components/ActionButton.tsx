import AnchorLink from "react-anchor-link-smooth-scroll"
import { SelectedPage, type ActionButtonProps } from "../types/types"


const ActionButton = ({children , setSelectedPage}:ActionButtonProps) => {
  return (
    <div>
      <AnchorLink className="rounded-md bg-yellow-400 px-10 py-2 hover:bg-yellow-500 text-black font-montserrat"
      onClick={()=>setSelectedPage(SelectedPage.ContactUs)}
      href={`#${SelectedPage.ContactUs}`}>
      {children}
      </AnchorLink>
    </div>
  )
}

export default ActionButton
