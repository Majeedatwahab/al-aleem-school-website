import { Link } from "react-router-dom";
import { IoSchoolSharp } from "react-icons/io5";
import { FaFacebook, FaInstagram, FaX, FaYoutube } from "react-icons/fa6";


export default function Footer() {
    return(
        <>
            <footer className="bg-[#800000] text-white py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Logo + Description */}
                                    <div>
                                        <div className="flex items-center gap-3 mb-4">
                                            <IoSchoolSharp className="text-4xl border border-white/30 rounded-lg shadow-md p-2 bg-white text-[#800000]" />
                                            <span className="text-2xl font-bold">Al-Aleem Academy</span>
                                        </div>
                                        <p className="text-sm leading-relaxed text-gray-100">
                                            Nurturing young minds and building tomorrow's leaders through
                                            quality education and character development.
                                        </p>
                                    </div>

                    {/* Quick Links */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
                        <nav className="flex flex-col space-y-2 text-sm mb-6">
                            <Link to="/about" className="hover:text-gray-300">About</Link>
                            <Link to="/programs" className="hover:text-gray-300">Programs</Link>
                            <Link to="/events" className="hover:text-gray-300">Events</Link>
                            <Link to="/contact" className="hover:text-gray-300">Contact</Link>
                        </nav>
                    </div>
                    {/* Programs */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Programs</h2>
                        <ul className="space-y-2 text-sm text-gray-100">
                            <li>Kindergarten</li>
                            <li>Nursery</li>
                            <li>Primary Education</li>
                            <li>Secondary Education</li>
                        </ul>
                    </div>
                    {/* Contact Info */}
                   
                    <div className="text-sm space-y-3">
                        <h2 className="text-xl font-semibold mb-3">Contact Info</h2>
                        <p>
                            <span className="font-bold text-amber-200">Primary Section:</span> <br />
                            No 15 Blk 2, Babandodo Street,
                            <br /> Makera, Kaduna South, Kaduna State.
                        </p>
                        <p>
                            <span className="font-bold text-amber-200">Secondary Section:</span> <br />
                            No 7 Rahama Road, Makera G.R.A, <br /> Makera Kaduna South,
                            Kaduna State.
                        </p>
                        <p>
                            <span className="font-semibold">Phone:</span> +234 8023969341, +234
                            8140025616
                        </p>
                        <p>
                            <span className="font-semibold">Email:</span>{" "}
                            info@alaleemacademy.edu
                        </p>

                        <div className="flex items-center gap-4 mt-4 text-lg">
                            <FaFacebook className="hover:text-gray-300 cursor-pointer" />
                            <FaX className="hover:text-gray-300 cursor-pointer" />
                            <FaInstagram className="hover:text-gray-300 cursor-pointer" />
                            <FaYoutube className="hover:text-gray-300 cursor-pointer" />
                        </div>
                    </div>

                   
                </div>
                {/* Bottom bar */}
                <div className="mt-10 border-t border-white/20 pt-4 text-center text-sm text-gray-200">
                    © {new Date().getFullYear()} Al-Aleem Academy Kaduna. All rights reserved.
                </div>
            </footer>
        </>
    )
}