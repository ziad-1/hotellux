import { Link } from "react-router-dom"

import socialIcon1 from '../../assets/social-icon-1.svg'
import socialIcon2 from '../../assets/social-icon-2.svg'
import socialIcon3 from '../../assets/social-icon-3.svg'
import socialIcon4 from '../../assets/social-icon-4.svg'

export default function Footer() {
  return (
    <>
      <div className="px-[5%]">
        <footer className="bg-white px-[7%] py-[100px]">
            <div className="flex border-b border-gray-400 pb-[50px] flex-col lg:flex-row lg:justify-between gap-10">
                <div className="lg:w-7/12">
                    <Link to='/' className="text-4xl font-bold font-bricolage text-black">
                        Hotel<span className="text-blue-600">Lux</span>
                    </Link>
                    <p className="mt-5 font-light tracking-wide text-gray-700">Subscribe our newsletter :</p>
                    <div className="mt-5 flex items-center bg-blue-50 px-5 py-2 w-full max-w-md rounded-full">
                        <input type="text" placeholder="enter your email" className="bg-transparent flex-1 outline-none placeholder:text-gray-600 text-sm"/>
                        <i className="ri-arrow-right-line text-xl bg-yellow-300 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer"></i>
                    </div>
                </div>
                <div className="lg:w-6/12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <div className="flex flex-col gap-3">
                                <Link to='/' className="text-4xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition">Home</Link>
                            </div>
                            <div className="flex flex-col gap-3">
                                <Link to='/about' className="text-4xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition">About Hotel</Link>
                            </div>
                            <div className="flex flex-col gap-3">
                                <Link to='/rooms' className="text-4xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition">Rooms</Link>
                            </div>
                            <div className="flex flex-col gap-3">
                                <Link to='/blog' className="text-4xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition">Blog</Link>
                            </div>
                            <div className="flex flex-col gap-3">
                                <Link to='/contact' className="text-4xl font-semibold font-bricolage text-[#204f5e] hover:text-[#ecb934] transition">Contact</Link>
                            </div>
                        </div>
                        <div>
                            <div className="flex flex-col gap-2">
                                <Link to='/' className="font-normal font-Bricolage text-[#204f5e] hover:text-[#ecb934] transition">Privacy Policy</Link>
                                <Link to='/' className="font-normal font-Bricolage text-[#204f5e] hover:text-[#ecb934] transition">Terms and conditiom</Link>
                                <Link to='/' className="font-normal font-Bricolage text-[#204f5e] hover:text-[#ecb934] transition">Cookie Policy</Link>
                                <Link to='/' className="font-normal font-Bricolage text-[#204f5e] hover:text-[#ecb934] transition">Careers</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex pt-18 flex-col lg:flex-row lg:justify-between gap-10">
            <div className="lg:w-1/2">
                <div className="flex items-center gap-3">
                {[socialIcon1, socialIcon2, socialIcon3, socialIcon4].map((icon, i) => (
                    <img
                    key={i}
                    src={icon}
                    alt={`social-icon-${i}`}
                    className="bg-blue-100 p-2 rounded-full hover:bg-[#00c3ff] cursor-pointer transition"
                    />
                ))}
                </div>
                <p className="mt-5 font-light tracking-wide text-gray-700">
                &copy; 2025. All rights reserved <span className="text-blue-800">Ziad Malek</span>
                </p>
            </div>
            <div className="lg:w-1/2">
                <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-4">
                    <h5 className="font-semibold text-2xl">Spain</h5>
                    <p>Gran Vía, Madrid, +34 174 705 812</p>
                </div>
                <div className="flex flex-col gap-4">
                    <h5 className="font-semibold text-2xl">Argentina</h5>
                    <p>Leehove 40, Buenos Aires, +31 174 705 811</p>
                </div>
                </div>
            </div>
            </div>
        </footer>
      </div>
    </>
  )
}
