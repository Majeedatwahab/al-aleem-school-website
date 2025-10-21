import { FiTarget, FiUsers } from "react-icons/fi";
import { FaRegHeart, FaRegStar } from "react-icons/fa";

export default function About() {
  const values = [
    {
      icon: FiTarget,
      title: "Excellence",
      description: "We strive for academic excellence and continuous improvement in all aspects of education.",
    },
    {
      icon: FaRegHeart,
      title: "Integrity",
      description: "We foster honesty, respect, and ethical behavior in our students and staff.",
    },

    {
      icon: FaRegStar,
      title: "Innovation",
      description: "We embrace modern teaching methods and technology to enhance learning experiences.",
    },

    {
      icon: FiUsers ,
      title: "Community",
      description: "We build strong relationships between students, families, and educators.",
    },
  ]
  return (
    <>
          <section id="about" className=" py-12 lg:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                  <h2 className="text-3xl lg:text-4xl font-bold text-balance">
                      About <span className="text-[#800000]">Al Aleem Academy</span>
                  </h2>
                <div className="max-w-3xl">
                      <p className="text-lg text-[#333333] font-medium text-pretty leading-relaxed mt-5">
                          For over 15 years, Al Aleem Academy has been a beacon of educational excellence, nurturing young minds from kindergarten through secondary education. Our commitment to holistic development ensures that every
                          student receives not just academic knowledge, but also the values and skills needed for success in life.
                      </p>
                      <p className=" text-lg text-[#333333] font-medium text-pretty leading-relaxed mt-3 ">
                          We believe in creating an inclusive environment where diversity is celebrated, creativity is encouraged,
                          and every child is empowered to reach their full potential.
                      </p>
                </div>
{/* Mission Statement */}
                <div className="bg-gray-300 p-4 border-l-10 border-[#800000] rounded-xl mt-4">
                      <h2 className="text-xl font-semibold mb-2 text-[#800000]">Our Mission</h2>
                    <p className="text-pretty text-[#333333]">
                          To provide quality education that develops critical thinking, character, and creativity while preparing students to be responsible global citizens.
                    </p>

                </div>
{/* Core Values */}
<div className=" mt-20">
            <div className="text-center mb-12">
              <h2 className="text-2xl lg:text-3xl font-bold mt-8 mb-4 text-[#333333]">Our Core Values</h2>
              <p className="mx-auto text-pretty text-lg max-w-2xl text-[#333333]">These fundamental principles guide everything we do at Al Aleem Academy.</p>
           </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="text-center group bg-white border border-[#F5E6C8] rounded-lg p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full "
                >
                  <div className="mx-auto p-3 bg-[oklch(0.35_0.15_25_/_0.1)] rounded-full w-fit group-hover:bg-[oklch(0.35_0.15_25_/_0.2)] transition-colors">
                    <value.icon className="h-8 w-8 text-[#800000]" />
                  </div>
                  <h4 className="text-xl font-semibold text-[#800000] mt-4">{value.title}</h4>
                  <p className="text-sm text-[#333333] text-pretty mt-2">{value.description}</p>
                </div>
              ))}
            </div>

</div>
            </div>


              
                  </section>
    </>
  )
}
