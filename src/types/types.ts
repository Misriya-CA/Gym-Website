import type { ReactNode } from "react";
import type React from "react";

export interface LinkProps {
    page : string;
    selectedPage : SelectedPage;
    setSelectedPage : (value:SelectedPage)=> void

}

export  interface NavProps {
    isTopOfPage : boolean
    selectedPage : SelectedPage;
    setSelectedPage : (value:SelectedPage)=> void

}


export  enum SelectedPage {
    Home ='home',
    Benefits = 'benefits',
    OurClasses = 'ourclasses',
    ContactUs = 'contact'


}

export interface ActionButtonProps {
    children : React.ReactNode,
    setSelectedPage :(value : SelectedPage)=>void
}

export interface CommonProps{
     setSelectedPage :(value : SelectedPage)=>void

}

export interface BenefitType{
   icon : ReactNode;
   title:string;
   description:string
}

export interface BenefitBoxType{
   icon : ReactNode;
   title:string;
   description:string
    setSelectedPage :(value : SelectedPage)=>void  
}

export interface OurClassType{
    name:string
    description ? : string
    image : string

}