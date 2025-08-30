import AnchorLink from "react-anchor-link-smooth-scroll"
import { SelectedPage, type BenefitBoxType } from "../types/types"



const BenefitBoxs = ({icon,title,description,setSelectedPage}:BenefitBoxType) => {
  return (
    <div className="mt-5 rounded-md border-2 border-gray-100 px-5 py-16 text-center ">
      <div className="mb-4 flex justify-center">
      <div className="rounded-full border-2 border-gray-100 bg-amber-50 p-4" >
        {icon}
      </div>
      </div>
      <h4 className="font-bold">{title}</h4>
      <p className="my-3">{description}</p>
      
      <AnchorLink className="text-sm font-bold text-red-800 underline hover:text-red-400"
              onClick={()=>setSelectedPage(SelectedPage.ContactUs)}
              href={`#${SelectedPage.ContactUs}`}
              >
              <p >Learn More</p>
              </AnchorLink>
    </div>
  )
}

export default BenefitBoxs
