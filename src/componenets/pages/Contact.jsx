
import sectionElement from "../../assets/section-element.png";
import element1 from "../../assets/element-1.png";
import element2 from "../../assets/element-2.png";
import element3 from "../../assets/element-3.png";
import { Link } from "react-router-dom";


export default function Contact() {
  return (
    <>
      <div className="section-banner mt-5 pt-6 relative flex flex-col items-center justify-center">
            <img src={sectionElement} className="w-full h-full section-banner-element-1 absolute" alt=""/>
            <img src={sectionElement} className="w-full h-full section-banner-element-2 absolute" alt=""/>
            <img src={element1} className="w-full h-full section-banner-element-3 absolute" alt=""/>
            <img src={element2} className="w-full h-full section-banner-element-4 absolute" alt=""/>
            <img src={element3} className="w-full h-full section-banner-element-5 absolute" alt=""/>
            <div className="section-banner-content flex items-center flex-col text-center z-55">
            <h1 className=" text-7xl font-semibold">Get In Touch!</h1>
            <div className=" mt-10 bg-[#d5f1f1] w-[250px] p-2 text-xl rounded">
                <Link to="/">Home</Link> &nbsp; / &nbsp; <span className="text-gray-500">Contact Us</span>
            </div>
            </div>
      </div>
      <section className="bg-[#f9fefe] py-[100px] w-full px-[100px]">
        <div className="w-full px-[5%] bg-white rounded-[20px] border border-gray-300 shadow-xl relative z-10 py-20">
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold uppercase text-[#1d2b3a]">First Name</label>
                        <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-[#10b4d1] focus-within:ring-2 transition-all duration-200">
                            <input type="text" placeholder="Enter Your First Name" className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]/60" required/>
                            <i className="ri-user-line text-[#10b4d1] text-xl ml-2 animate-pulse"></i>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold uppercase text-[#1d2b3a]">Last Name</label>
                        <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-[#10b4d1] focus-within:ring-2 transition-all duration-200">
                            <input type="text" placeholder="Enter Your Last Name" className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]/60" required/>
                            <i className="ri-user-smile-line text-[#10b4d1] text-xl ml-2 animate-pulse"></i>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold uppercase text-[#1d2b3a]">Email</label>
                        <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-[#10b4d1] focus-within:ring-2 transition-all duration-200">
                            <input type="email" placeholder="Enter Your Email" className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]/60" required/>
                            <i className="ri-mail-line text-[#10b4d1] text-xl ml-2 animate-pulse"></i>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold uppercase text-[#1d2b3a]">Phone Number</label>
                        <div className="flex items-center bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-3 focus-within:ring-[#10b4d1] focus-within:ring-2 transition-all duration-200">
                            <input type="tel" placeholder="Enter Your Phone Number" className="w-full bg-transparent outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]/60" required/>
                            <i className="ri-phone-line text-[#10b4d1] text-xl ml-2 animate-pulse"></i>
                        </div>
                    </div>
                </div>
                {/* message */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold uppercase text-[#1d2b3a]">Message</label>
                    <textarea rows="6" placeholder="Your Message..." className="w-full bg-[#f0fbfd] border border-[#d0e7ea] rounded-lg px-4 py-4 resize-none outline-none text-[#1d2b3a] placeholder:text-[#1d2b3a]/60 focus:ring-2 focus:ring-[#10b4d1] transition-all duration-200" required></textarea>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center mt-4">
                    <p className="text-sm text-[#1d2b3a]/80 italic mb-4 md:mb-0">
                        *We promise not to disclose your personal informations to third parties
                    </p>
                    <button type="submit" className="bg-[#f2c94c] hover:bg-[#e6b326] text-white px-10 py-3 rounded-full font-semibold tracking-widest hover:scale-105 transition-transform duration-300 cursor-pointer">SEND</button>
                </div>
            </form>
        </div>
      </section>
    </>
  )
}
