import { IoBookOutline } from "react-icons/io5";
import { MdOutlinePeopleAlt } from "react-icons/md";
import { FiAward } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa6";

export default function Hero() {
    return (
        <main>
            <section className="bg-white py-12 lg:py-20" id="home">
                <div className="max-w-4xl mx-auto  px-4 sm:px-6 lg:px-8">
                    {/* Heading */}
                    <h1 className="text-[#333333] font-bold text-4xl lg:text-5xl leading-tight">
                        Welcome to <span className="text-[#800000]">Al Aleem Academy</span>
                    </h1>
                    <p className="mt-6 text-lg text-[#333333] leading-relaxed">
                        Nurturing young minds from kindergarten through secondary education with
                        excellence, integrity, and a commitment to holistic development.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 ">
                       <a href="#programs">
                            <button className="bg-[#800000] text-white px-6 py-3 rounded-md font-bold cursor-pointer flex items-center group">
                                Explore Programs
                                <FaArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                       </a>
                       <a href="#contact">
                            <button className="bg-white px-6 py-3 border border-gray-300 font-bold rounded-md hover:bg-[#FFFDDD] cursor-pointer">
                                Schedule a Visit
                            </button>
                       </a>
                    </div>

                    {/* Stats */}
                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-gray-300">
                        <div className="flex flex-col items-center">
                            <IoBookOutline className="text-[#800000] h-10 w-10" />
                            <p className="text-2xl text-[#800000] font-bold mt-3">4</p>
                            <span className="text-[#333333] font-medium">Education Levels</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <MdOutlinePeopleAlt className="text-[#800000] h-10 w-10" />
                            <p className="text-2xl text-[#800000] font-bold mt-3">500+</p>
                            <span className="text-[#333333] font-medium">Students</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <FiAward className="text-[#800000] h-10 w-10" />
                            <p className="text-2xl text-[#800000] font-bold mt-3">25</p>
                            <span className="text-[#333333] font-medium">Years Of Excellence</span>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
