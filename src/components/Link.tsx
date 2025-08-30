import AnchorLink from "react-anchor-link-smooth-scroll"
import type { LinkProps, SelectedPage } from "../types/types"



const Link = ({page,selectedPage,setSelectedPage}:LinkProps) => {
    const lowerCasePage = page.toLowerCase().replace(/ /g,"") as SelectedPage
  return ( 
    <div>
     <AnchorLink className={`${selectedPage === lowerCasePage ? "text-red-300": "" } transition duration-500 hover:text-red-400`}
      href={`#${lowerCasePage}`} onClick={()=> setSelectedPage(lowerCasePage)} >
        {page}
     </AnchorLink>
    </div>
  )
}

export default Link
