import { FaClock,  FaPhoneAlt,  } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
import { MdOutlineLocationOn } from "react-icons/md";


export default function Contact(){
    return(
        <>
        <section className="" id="contact">
                <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                    <h2 className="text-3xl lg:text-4xl text-[#333333] text-center font-bold text-balance">
                        Get in <span className="text-[#800000]">Touch</span>
                </h2>
                    <p className="text-center text-lg lg:text-xl text-[#555555] mt-4 max-w-3xl mx-auto">
                        We'd love to hear from you. Contact us to learn more about our programs or to schedule a visit to our campus.
                    </p>
                    <div className="grid lg:grid-cols-2 gap-12 mt-8 p-3">
                        <div className="space-y-8">
                            <h3 className="text-2xl font-semibold mb-6 text-[#222222]">Contact Information</h3>
                            <div className="flex items-start space-x-4">
                                <div className="bg-[oklch(0.35_0.15_25_/_0.2)] p-3 rounded-lg  text-[#800000]">
                                    <MdOutlineLocationOn className="h-6 w-6" />
    </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Address</h4>
                                    <p className="text-[#636363] font-semibold">
                                        No 15 Blk 2, Babandodo Street,
                                        <br />
                                        Makera, Kaduna South, 
                                        <br />
                                        Kaduna State.
                                    </p>
                                </div>

                               
</div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-[oklch(0.35_0.15_25_/_0.2)]  text-[#800000] p-3 rounded-lg">
                                    <FaPhoneAlt className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Phone</h4>
                                    <p className="text-[#636363] font-semibold">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-[oklch(0.35_0.15_25_/_0.2)] p-3  text-[#800000] rounded-lg">
                                    < MdMailOutline className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Email</h4>
                                    <p className="text-[#636363] font-semibold ">info@alaleemacademy.edu</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-[oklch(0.35_0.15_25_/_0.2)] p-3 text-[#800000] rounded-lg">
                                    <FaClock className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Office Hours</h4>
                                    <p className="text-[#636363] font-semibold">
                                        Monday - Thursday: 8:00 AM - 3:00 PM
                                        <br />
                                        Friday: 8:00 AM - 1:00 PM
                                        <br />
                                        Saturday - Sunday: Closed
                                       
                                    </p>
                                </div>
                            </div>
                           
                        </div>
                        {/* Contact Form*/}
                        <div className=" rounded-xl p-6 w-full bg-white shadow-sm">
                            <h2 className="font-bold text-[#222222] text-xl ">Send a Message</h2>
                            <div className="space-y-4 mt-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="">
                                        <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                                            First Name
                                        </label>

                                        <input type="text" placeholder="Enter your first name" className="h-8 p-2 border border-neutral-50 rounded-lg shadow-sm bg-white" />
                                    </div>
                                    <div>
                                        <label htmlFor="lastName" className="block text-sm] font-medium mb-2">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter your last name"
                                            className="h-8 p-2 border border-neutral-50 rounded-lg shadow-sm bg-white"
                                        />


                                    </div>

                                   
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm  font-medium mb-2">
                                        Email
                                    </label>
                                    <input type="email" placeholder="Enter your email" className="w-full h-10 p-2 border border-neutral-50 rounded-lg shadow-sm bg-white" />
                                </div>

                                <div>
                                    <label htmlFor="number" className="block text-sm font-medium mb-2">
                                        Phone Number
                                    </label>
                                    <input type="tel" placeholder="Enter your phone number" className="w-full h-10 p-2 border border-neutral-50 rounded-lg shadow-sm bg-white" />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                                        Subject
                                    </label>
                                    <input type="text" placeholder="What is this regarding?" className="w-full h-10 p-2 border border-neutral-50 rounded-lg shadow-sm bg-white"/>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                                        Message
                                    </label>
                                    <textarea id="message" placeholder="Tell us more about your inquiry..." className="w-full p-2 border border-neutral-50 rounded-lg shadow-sm bg-white" rows="3" cols="30"/>
                                </div>

                                <button className="w-full bg-[#800000] text-white p-2 cursor-pointer rounded-md hover:bg-[#660000] transition-colors duration-300">
                                    Send Message
                                </button>
                            </div>


                        </div>
                    </div>
            </div>
        </section>
        </>
    )
}