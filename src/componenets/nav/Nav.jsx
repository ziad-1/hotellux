import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import bookmark from '../../assets/bookmark.svg'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled , setIsScrolled] = useState(false);
  const [isModalOpen , setIsModalOpen] = useState(false);
  const [checkInDate , setCheckInDate] = useState(null);
  const [checkOutDate , setCheckOutDate] = useState(null);


  useEffect(()=>{
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll',handleScroll);
    return () => window.removeEventListener('scroll',handleScroll)
  },[]);

  return (
    <div>
      {/* NAVBAR */}
      <nav className={`navbar bg-white px-[8%] h-[100px] w-full fixed top-5 left-0 lg:left-10 rounded-2xl lg:w-[95%] flex 
        justify-between items-center z-[9999] transition-all duration-300 ${isScrolled ? 'bg-[#111111] shadow-md' : 'bg-transparent'}`}>
          <Link to='/' className='text-4xl font-bold logo font-bricolage'>
          Hotel<span>Lux</span>
          </Link>
          {/* MENU */}
          <ul className={`menu flex-col lg:flex-row lg:flex absolute lg:static top-full left-0 w-full lg:w-auto bg-white md:pl-5 md:py-4 lg:bg-transparent z-50 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}
          lg:max-h-full lg:opacity-100 gap-5 text-sm font-medium`}>
            <li>
              <Link to='/' className={`uppercase inline-block hover:bg-transparent focus:bg-transparent focus:outline-none text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0! lg:py-0!`}>Home</Link>
            </li>
            <li>
              <Link to='/about' className={`uppercase inline-block hover:bg-transparent focus:bg-transparent focus:outline-none text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0! lg:py-0!`}>About</Link>
            </li>
            <li>
              <Link to='/services' className={`uppercase inline-block hover:bg-transparent focus:bg-transparent focus:outline-none text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0! lg:py-0!`}>Services</Link>
            </li>
            <li>
              <Link to='/rooms' className={`uppercase inline-block hover:bg-transparent focus:bg-transparent focus:outline-none text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0! lg:py-0!`}>Rooms</Link>
            </li>
            <li>
              <Link to='/blog' className={`uppercase inline-block hover:bg-transparent focus:bg-transparent focus:outline-none text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0! lg:py-0!`}>Blog</Link>
            </li>
            <li>
              <Link to='/contact' className={`uppercase inline-block hover:bg-transparent focus:bg-transparent focus:outline-none text-base opacity-70 hover:opacity-100 md:opacity-100 transition px-4 py-2 lg:px-0! lg:py-0!`}>Contact</Link>
            </li>
          </ul>
          {/* RIGHT SIDE BUTTONS */}
          <div className="flex items-center gap-3">
            <button
            onClick={()=>setIsModalOpen(true)}
            className='btn custom-btn bg-[#ecb934] flex items-center py-4 lg:py-6! lg:px-16! px-4 rounded-full gap-3 text-white uppercase tracking-widest '
            >
              <img src={bookmark} alt="bookmark" className='invert brightness-0' />
              <span className='hidden lg:block'>Book Now</span>
            </button>
            {/* MOBILE MENU TOGGLE */}
            <div className="lg:hidden block">
              <button onClick={()=> setIsOpen(!isOpen)} className='cursor-pointer'>
                <i className={`ri-menu-line text-4xl transition ${isOpen? 'hidden' : 'block'}`}></i>
                <i className={`ri-close-line text-4xl transition ${isOpen? 'block' : 'hidden'}`}></i>
              </button>
            </div>
          </div>
          {/* MODAL FORM */}
          {
            isModalOpen && (
              <div className="fixed nav-form inset-0 z-[999] flex items-center justify-center bg-[rgba(32,79,94,0.9)]">
                <div className="bg-white w-full max-w-[420px] p-10 rounded-2xl shadow-lg relative ">

                  {/* Close Button */}
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute top-4 right-4 text-[#204f5e] hover:bg-[#ecb934] hover:text-white rounded-full w-[32px] h-[32px]  transition"
                  >
                    <i className="bi bi-x-lg text-base"></i>
                  </button>

                  {/* Title */}
                  <h2 className="text-2xl font-semibold mb-10 text-[#204f5e] ">Search</h2>

                  {/* Form */}
                  <form className="space-y-8 ">

                    {/* Check-In */}
                    <div>
                      <label className="block text-sm font-semibold text-[#204f5e] tracking-widest uppercase mb-2">
                        Check-in
                      </label>
                      <DatePicker
                        selected={checkInDate}
                        onChange={(date) => setCheckInDate(date)}
                        placeholderText="Select Check-in date"
                        className="w-full p-3 h-[55px] bg-[#eafbfb] rounded-md border border-[#d5f1f1] outline-none text-gray-700 placeholder-gray-400"
                        dateFormat="dd/MM/yyyy"
                      />
                    </div>

                    {/* Check-Out */}
                    <div>
                      <label className="block text-sm font-semibold text-[#204f5e] tracking-widest uppercase mb-2">
                        Check-out
                      </label>
                      <DatePicker
                        selected={checkOutDate}
                        onChange={(date) => setCheckOutDate(date)}
                        placeholderText="Select date"
                        minDate={checkInDate}
                        className="w-full p-3 h-[55px] bg-[#eafbfb] rounded-md border border-[#d5f1f1] outline-none text-gray-700 placeholder-gray-400"
                        dateFormat="dd/MM/yyyy"
                      />
                    </div>

                    {/* Adults */}
                    <div>
                      <label className="block text-sm font-semibold text-[#204f5e] tracking-widest uppercase mb-2">
                        Adults
                      </label>
                      <input
                        type="number"
                        placeholder="0"
                        min="1"
                        className="w-full p-3 h-[55px] bg-[#eafbfb] rounded-md border border-[#d5f1f1] outline-none text-gray-700 placeholder-gray-400"
                      />
                    </div>

                    {/* Search Button */}
                    <button
                      type="submit"
                      className="bg-[#46c2ff] hover:bg-[#32b8f8] h-[40px] text-white py-3 rounded-full w-full uppercase tracking-widest font-semibold transition duration-300"
                    >
                      Search
                    </button>
                  </form>
                </div>
              </div>
            )
          }
        </nav>
    </div>
  )
}
