import { HiMenuAlt2 } from "react-icons/hi";
import { IoSchoolSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <header className="top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b  border-gray-300 shadow-sm sticky p-3 flex justify-between items-center">
  

                <div className="flex  items-center gap-3 p-4">
                    <IoSchoolSharp className="text-4xl bg-[#800000] text-white p-2 rounded-sm" />
                    <span className="text-xl font-bold text-[#800000]">Al-Aleem Academy</span>
                </div>
                <nav className="">
                   <div className="">
                        {/* Desktop Nav*/}
                        <div className="font-medium text-[#333333] hidden lg:flex gap-10 text-base">
                            <a href="#home" className="hover:text-[#800000]">Home</a>
                            <a href="#about" className="hover:text-[#800000]">About</a>
                            <a href="#programs" className="hover:text-[#800000]">Programs</a>
                            <a href="#events" className="hover:text-[#800000]">Events</a>
                            <a href="#contact" className="hover:text-[#800000]">Contact</a>
                        </div>


                        

                        {/* Hamburger Menu */}

                    <div className="lg:hidden text-xl cursor-pointer">
                            <HiMenuAlt2 onClick={()=> setIsOpen(!isOpen)} />
                    </div>
                   </div>
                </nav>

            </header>
            {/* Mobile Menu*/}
            <div className="">
{isOpen && (
                    <div className="lg:hidden bg-white shadow-md px-4 py-4 flex flex-col gap-4 text-base font-medium text-[#333333] absolute top-16 left-0 right-0 z-50">
                        <a href="#home" className="hover:text-[#800000]" onClick={()=>setIsOpen(false)}>Home</a>
                        <a href="#about" className="hover:text-[#800000]" onClick={() => setIsOpen(false)} >About </a>
                        <a href="#programs" className="hover:text-[#800000]" onClick={() => setIsOpen(false)}>Programs</a>
                        <a href="#events" className="hover:text-[#800000]" onClick={() => setIsOpen(false)}>Events</a>
                        <a href="#contact" className="hover:text-[#800000]" onClick={() => setIsOpen(false)}>Contact</a>

    </div>
)}
            </div>
        </>
    )
}