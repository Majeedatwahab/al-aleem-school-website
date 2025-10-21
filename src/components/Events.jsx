
import { FaTheaterMasks, FaFlag, FaGlobe, FaPalette, FaGraduationCap, FaBriefcase } from "react-icons/fa";
import { FaG } from "react-icons/fa6";
export default function Events(){

    const Events = [
        {
            icon: FaTheaterMasks,
            title: "Cultural Day",
            description: "A day to celebrate our rich cultural diversity as students showcase their traditional attire, food, music, and performances that reflect their heritage.",
        },

        {
            icon: FaGlobe,
            title: "International Cultural Day",
            description: "An exciting event where our students explore and represent cultures from around the world, promoting global awareness and unity."
        },

        {
            icon: FaPalette,
            title: "Color Day",
            description: "A fun-filled day where students engage in various activities centered around colors, including art projects, games, and themed dress-up to celebrate creativity and joy."
        },

        {
            icon: FaGraduationCap,
            title: "Graduation Ceremony",
            description: "A memorable event marking the achievements of our graduating students, featuring speeches, awards, and celebrations to honor their hard work and dedication."
        },
        {
            icon: FaBriefcase,
            title: "Career Day",
            description: "A special day where students dress up as the professionals they aspire to become, from doctors and engineers to artists and entrepreneurs — inspiring dreams and imagination for the future."
        },

        {
            icon: FaFlag,
            title: "Independence Day",
            description:
                "A patriotic celebration that honors our nation's independence through parades, songs, and student performances that reflect love and pride for our country.",
            
        },
    ]
    return(
        <>
        <section className="" id="events">
                <div className=" px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <h2 className="text-3xl lg:text-4xl text-[#333333] text-center font-bold text-balance">
                        Events <span className="text-[#800000]"> and </span> Celebrations
                </h2>
                <p className="text-center text-lg lg:text-xl text-[#555555] mt-4 max-w-3xl mx-auto">
                        Discover the exciting activities that bring our school community together while showcasing our culture, creativity, and achievements.
                </p>

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                    <div className="mt-12 space-y-8 grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
                        {Events.map((event, index)=>(
                            <div className="bg-white border border-[#F5E6C8] rounded-xl p-8 flex flex-col items-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full" key={index}>
                                <div className="p-3 text-red-300 rounded-full flex justify-center items-center mb-5">
                                    <event.icon className="h-8 w-8 text-[#800000]" />
                                </div>
                                <h3 className="text-2xl font-semibold text-[#222222] mb-4 text-center">{event.title}</h3>
                                <p className="text-sm text-pretty text-[#808080]">{event.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}