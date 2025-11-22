import CountUp from "react-countup";
import authorImg from '../../assets/faces-4.jpg';
import signatureImg from '../../assets/signature.png';
import heroImg from '../../assets/about-2.png';
import { Link } from "react-router-dom";
import sectionElement from '../../assets/section-element.png';
import element1 from '../../assets/element-1.png';
import element2 from '../../assets/element-2.png';
import element3 from '../../assets/element-3.png';

export default function About() {
  return (
    <>
      <div className="section-banner mt-5 pt-6 relative flex items-center justify-center">
        <img src={sectionElement} className="w-full h-full section-banner-element-1 absolute" alt="" />
        <img src={sectionElement} className="w-full h-full section-banner-element-2 absolute" alt="" />
        <img src={element1} className="w-full h-full section-banner-element-3 absolute" alt="" />
        <img src={element2} className="w-full h-full section-banner-element-4 absolute" alt="" />
        <img src={element3} className="w-full h-full section-banner-element-5 absolute" alt="" />
        <div className="section-banner-content flex items-center flex-col text-center z-55">
            <h1 className="text-7xl font-semibold"> We are the largest <br /> central hotel</h1>
            <div className="mt-10 bg-[#d5f1f1] w-[250px] p-2 text-xl rounded">
                <Link to='/'>Home</Link> &nbsp; / &nbsp;
                <span className="text-gray-500">About</span>
            </div>
        </div>
      </div>
      <div className="bg-[#f9fefe] py-20 px-[5%] w-full pb-0">
        <div className="w-full p-10 lg:p-[100px] bg-white rounded-[20px] shadow-2xl relative z-10">
            <div className="mx-auto ">
                <div className="mb-12">
                    <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">About Us</span>
                    <h2 className="text-3xl sm:text-4xl font-semibold mt-4 text-[#1d2b3a]">Story about us</h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-[#1d2b3a] leading-relaxed text-[15px]">
                    <div>
                        <p className="mb-5 text-gray-700">
                            Lorem ipsum dolor sit amet, consectetur
                            adipisicing elit. Mollitia quos consequatur
                            odit nam perferendis blanditiis amet eos
                            assumenda excepturi pariatur atque
                            consequuntur quisquam, architecto quam 
                            dolore eum officia culpa tempore ut nemo.
                            Ex modi dolores unde perferendis hic corporis 
                            beatae repudiandae, explicabo accusantium 
                            similique aliquid atque adipisci aspernatur
                            soluta. Reiciendis, illum ex accusamus corrupti
                        </p>
                        <p className="mb-5 text-gray-700">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Rem eum assumenda numquam voluptatem, 
                            nulla, eos magni voluptas reiciendis soluta 
                            harum facere alias ab excepturi. Sequi aliquam 
                            quam eveniet itaque ex modi harum beatae blanditiis 
                            at hic animi id minus quae, 
                        </p>
                        <p className="mb-5 text-gray-700"> 
                            dolores error sunt provident 
                            tempora? At cumque odio reprehenderit 
                            explicabo rerum minus ut suscipit accusamus 
                            veniam voluptates. Ut, ipsum quo fuga dolores 
                            consectetur
                        </p>
                    </div>
                    <div>
                        <p className="mb-5 text-gray-700">
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nulla totam impedit aut, omnis quae non 
                            et est eaque similique esse voluptatem dignissimos 
                            necessitatibus atque consequuntur blanditiis iste 
                            sequi quaerat numquam perspiciatis libero a? Alias 
                            et saepe, ipsa dolores beatae maiores aliquid magnam. 
                            Officiis iusto omnis error deleniti quos voluptatem maxime!
                        </p>
                        <p className="mb-5 text-gray-700">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                            Quis vitae autem error earum  
                        </p>
                        <p className="mb-8 text-gray-700">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                            Recusandae, labore. Sint eaque libero veniam harum ea vero 
                        </p>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
                            <div className="flex items-center gap-4">
                                <img src={authorImg} alt="emma millar" className="w-12 h-12 rounded-full object-cover" />
                                <div>
                                    <h4 className="font-semibold text-[#1d2b3a]">Emma Miller</h4>
                                    <span className="text-sm text-gray-500">Hotel Administrator</span>
                                </div>
                            </div>
                            <img src={signatureImg} alt="signature" className="w-32 object-contain" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <div className="bg-[#f3fdfd] w-full px-[8%] lg:px-[12%] py-[100px] overflow-hidden pb-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center lg:justify-start relative">
                <img src={heroImg} className="w-full max-w-md object-contain" alt="" />
            </div>
            <div className="text-[#1d2b3a] text-center lg:text-left">
                <span className="bg-[#d5f1f1] text-xs px-4 py-1 rounded-full uppercase tracking-widest text-gray-600 inline-block mb-4 ">About Us</span>
                <h2 className="text-3xl sm:text-4xl font-semibold mb-6">Discover the <br /> <span className="text-[#1d2b3a]">Touh of nature</span></h2>
                <p className="text-gray-600 text-[15px] mb-4">Lorem ipsum consectetur adipisicing elit. Nam qui in quis ducimus temporibus aperiam voluptatum repudiandae voluptas fugiat praesentium.</p>
                <p className="text-gray-600 ">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur natus quas, doloribus, architecto sit explicabo accusantium numquam vero nesciunt porro rerum aperiam minus iusto nisi assumenda, qui distinctio consequatur amet!</p>
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-7">
                    <button className="bg-[#ecb934] hover:bg-[#d6a523] text-white font-semibold px-6 py-3 rounded-full transition flex items-center gap-2 cursor-pointer">
                        <i className="ri-mail-line"></i> READ MORE
                    </button>
                    <a href="#" className="font-semibold text-[#1d2b3a] inline-flex items-center group">
                        BOOK NOW <span className="ml-1 group-hover:translate-x-1 transition-transform">⟶</span>
                    </a>
                </div>
            </div>
        </div>
      </div>
      <div className="bg-[#f9fefe] py-[50px] w-full pt-0">
        <div className="w-full lg:w-[95%] mx-auto py-16 px-6 bg-white rounded-[20px] shadow-2xl relative z-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-center">
            {/* card 1 */}
            <div>
                <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2 ">
                    <CountUp end={1244} duration={2.5}><span className="text-[#ecb934] ">+</span></CountUp>
                </h3>
                <p className="uppercase text-sm tracking-widest text-gray-600">Visitors Monthly</p>
            </div>
            {/* card 2 */}
            <div>
                <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2 ">
                    <CountUp end={24} duration={2.5}><span className="text-[#ecb934] ">+</span></CountUp>
                </h3>
                <p className="uppercase text-sm tracking-widest text-gray-600">Visitors Monthly</p>
            </div>
            {/* card 3 */}
            <div>
                <h3 className="text-3xl sm:text-4xl font-bold text-[#1d2b3a] mb-2 ">
                    <CountUp end={44} duration={2.5}><span className="text-[#ecb934] ">+</span></CountUp>
                </h3>
                <p className="uppercase text-sm tracking-widest text-gray-600">Visitors Monthly</p>
            </div>
            {/* card 4 */}
            <div>
                <h3 className="text-3xl sm:text-4xl font-bold text-[#1D2B3A] mb-2 ">
                    <CountUp end={12} duration={2.5}><span className="text-[#ecb934] ">+</span></CountUp>
                </h3>
                <p className="uppercase text-sm tracking-widest text-gray-600">Visitors Monthly</p>
            </div>
            </div>
        </div>
      </div>
    </>
  )
}
