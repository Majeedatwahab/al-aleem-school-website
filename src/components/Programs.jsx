

import { LuBaby, LuPalette, LuBookOpen, LuGraduationCap } from "react-icons/lu";
export default function Programs(){
    const programs = [
        {
            icon: LuBaby,
            title: "Kindergarten",
            description: "Early childhood education focusing on play-based learning and social development.",
            age: "Ages 3-4",
            features: ["Play-based learning", "Social skills development", "Creative activities", "Basic literacy"],
           
        },

        {
            icon: LuPalette ,
            title: "Nursery",
            description: "Foundation years building essential skills through interactive and engaging activities.",
            age: "Ages 4-5",
            features: ["Interactive learning", "Motor skills development", "Language foundation", "Art & crafts"],
        },
        {
            icon: LuBookOpen,
            title: "Primary",
            description: "Comprehensive primary education with strong emphasis on core subjects and character building.",
            age: "Ages 6-11",
            features: ["Core subjects mastery", "Character development", "Sports activities", "Science exploration"],
        },
        {
            icon: LuGraduationCap,
            title: "Secondary",
            description: "Advanced secondary education preparing students for higher education and future careers.",
            age: "Ages 12-18",
            features: ["Advanced curriculum", "Career guidance", "Leadership programs", "University preparation"],
        },
    ]
    return(
        <>
        <section className="" id="programs">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                    <h2 className="text-3xl lg:text-4xl text-[#333333] text-center font-bold text-balance">
                        Our Educational <span className="text-[#800000]">Programs</span>
                    </h2>
                    <p className="text-center text-lg lg:text-xl text-[#555555] mt-4 max-w-3xl mx-auto">
                        From early childhood to secondary education, we provide comprehensive programs tailored to each developmental stage.
                    </p>
                    <div className="">
                        <div className="mt-12 grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
                            {programs.map((program, index)=>(
                                <div className=" group bg-white border border-[#F5E6C8] rounded-lg p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full" key={index}>
                                    <div className="text-center">
                                        <div className="mx-auto mb-6 p-3 bg-[oklch(0.35_0.15_25_/_0.1)] rounded-full w-fit group-hover:bg-[oklch(0.35_0.15_25_/_0.2)] transition-colors">
                                            <program.icon className="h-8 w-8 text-[#800000]" />
                                        </div>
                                        <h2 className="mb-4 text-xl font-bold text-[#222222]">{program.title}</h2>
                                        <h3 className="mb-6 font-medium text-[#d1a84b]">{program.age}</h3>
                                    </div>
                                    <div className="space-y-4">
                                        <p className="text-sm text-pretty text-[#808080]">{program.description}</p>
                                        <ul className="list-disc marker:text-[#800000] pl-5 space-y-2">
                                            {program.features.map((feature, featureIndex)=>(
                                                <li className="" key={featureIndex}>
                                                    <div className="">
                                                        {feature}
                                                    </div>

                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <button className=" mt-4 flex justify-center items-center border border-gray-200 px-2 py-1 w-full rounded-lg font-semibold hover:bg-amber-200 bg-transparent">Learn More</button>

                              </div>
                            ))}
                        </div>
                    </div>
                    </div>
        </section>
        </>
    )
}