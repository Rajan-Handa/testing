<!--
mai tumhe sara code dunga usmai jo font btaunga unhe change krdo please 
import { useState } from 'react'
import logo from './assets/logo.png'
import heroBackground from './assets/hero-background.png'
import penImage from './assets/pen.png'
import findTalentImage from './assets/findtalent.png'
import wiproLogo from './assets/wipro.png'
import accentureLogo from './assets/accenture.png'
import tcsLogo from './assets/tcs.png'
import parkerLogo from './assets/parker.png'
import successStoriesImage from './assets/success-stories.png'
import life1 from './assets/life1.png'
import life2 from './assets/life2.png'
import life3 from './assets/life3.png'
import life4 from './assets/life4.png'
import life5 from './assets/life5.png'
import group from './assets/group.png';
import left from './assets/left.png';
import right from './assets/right.png';
import llogo from './assets/llogo.png';


function App() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    program: '',
    message: '',
  })

  const [alumniCarouselIndex, setAlumniCarouselIndex] = useState(0)
  const [successStoryIndex, setSuccessStoryIndex] = useState(0)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  // Alumni carousel data
  const alumniCompanies = [
    { name: 'Wipro', logo: wiproLogo },
    { name: 'Accenture', logo: accentureLogo },
    { name: 'TCS', logo: tcsLogo },
    { name: 'Parker Aerospace', logo: parkerLogo },
  ]

  // Success stories data
  const successStories = [
    {
      name: 'Ayushi',
      company: 'CapitalMia',
      quote:
        "My experience with IIMT University's placement cell was outstanding! They genuinely care about students' success and offered us excellent guidance. The university's focus on hands-on training truly prepared me for a great career.",
    },
    {
      name: 'Student 2',
      company: 'Company Name',
      quote: 'Placeholder testimonial text for second success story.',
    },
    {
      name: 'Student 3',
      company: 'Company Name',
      quote: 'Placeholder testimonial text for third success story.',
    },
  ]

  const nextAlumniSlide = () => {
    // Move to next slide, loop back to start after showing all
    setAlumniCarouselIndex((prev) => {
      const totalSlides = Math.ceil(alumniCompanies.length / 4)
      return (prev + 1) % totalSlides
    })
  }

  const prevAlumniSlide = () => {
    // Move to previous slide, loop to end if at start
    setAlumniCarouselIndex((prev) => {
      const totalSlides = Math.ceil(alumniCompanies.length / 4)
      return (prev - 1 + totalSlides) % totalSlides
    })
  }

  const nextSuccessStory = () => {
    setSuccessStoryIndex((prev) => (prev + 1) % successStories.length)
  }

  const prevSuccessStory = () => {
    setSuccessStoryIndex((prev) => (prev - 1 + successStories.length) % successStories.length)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
<section className="relative min-h-[90vh] bg-[#0f172a] overflow-hidden">
  {/* Background image */}
  <div className="absolute inset-0 z-0">
    <img
      src={heroBackground}
      alt=""
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-[#0f172a]/40" />
  </div>

<div className="relative max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8">

  {/* Left Portion */}
  <div className="flex-1 max-w-[55%] text-white ml-12">
    <div className="mb-6">
      <img
        src={logo}
        alt="CHOOSE IIMT CHASE SUCCESS"
        className="h-12 sm:h-16"
      />
    </div>

    <h1
      style={{ fontFamily: "Inter, sans-serif" }}
      className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-[#FF9600]"
    >
      DON'T JUST <br />CHOOSE <br /> A COLLEGE.
      <br />
      <span className="font-script text-4xl sm:text-5xl lg:text-6xl font-semibold italic text-white">
        Choose a Future.
      </span>
    </h1>

    <hr className="w-2/5 h-[1px] bg-yellow-400 border-none mb-4" />

    <p className="text-sm sm:text-base tracking-widest uppercase text-white mt-6">
      JOIN IIMT UNIVERSITY, <br /> GREATER NOIDA <br />ADMISSIONS OPEN <br />
      <span className="text-[#FF9600] text-[39px] leading-[39px] font-black uppercase">
        2026-27
      </span>
    </p>
  </div>

  {/* Right: Form */}
  <div className="flex-shrink-0 w-full lg:w-[400px] -ml-8">
    <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col justify-between min-h-[360px]">
      <h2 className="mb-4">
        <span className="font-inter text-[48px] leading-[48px] tracking-[0.96px] font-normal text-[#0D2E6B]">
          Choose Your
        </span>
        <br />
        <span className="flex items-center gap-4">
          <span className="w-[44px] h-[1px] bg-[#0D2E6B]"></span>
          <span className="font-aileron text-[50px] leading-[50px] font-bold uppercase text-[#D21417]">
            CALLING
          </span>
        </span>
      </h2>

      <form onSubmit={handleSubmit} className="space-y-2 flex flex-col justify-between h-full">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="NAME"
          className="w-full px-4 py-3 placeholder-black bg-[#ECECEC] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
        />

        <input
          type="tel"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          placeholder="CONTACT NO"
          className="w-full px-4 py-3 placeholder-black bg-[#ECECEC] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="EMAIL"
          className="w-full px-4 py-3 placeholder-black bg-[#ECECEC] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
        />

        <select
          name="program"
          value={formData.program}
          onChange={handleChange}
          className="w-full px-4 py-3 placeholder-black bg-[#ECECEC] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none appearance-none"
        >
          <option value="">PROGRAM</option>
          <option value="bca">BCA</option>
          <option value="bba">BBA</option>
          <option value="btech-cse">B. Tech. CSE</option>
          <option value="mba">MBA</option>
        </select>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={2}
          placeholder="MESSAGE"
          className="w-full px-4 py-3 placeholder-black bg-[#ECECEC] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none resize-none"
        />

        <div className="flex justify-center mt-2">
          <button
            type="submit"
            className="w-[200px] h-[42px] bg-[#1B68B2] text-white font-semibold uppercase tracking-wider rounded-lg transition-colors hover:bg-[#155a96] shadow-[0_4px_14px_rgba(27,104,178,0.5)]"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  </div>

</div>


</section>


      {/* About / Information Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-800 text-base leading-relaxed mb-12">
            For over 30 years, IIMT has been a name that students, parents, and recruiters have
            trusted not just for degrees, but for direction. With a growing community of 100000+
            alumni, our legacy is built on real stories of transformation of students who dared to
            dream and were empowered to achieve.
          </p>
          
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 justify-items-center">

  <div className="w-[340px] h-[250px] bg-red-600 text-white rounded-lg p-8 text-center flex flex-col justify-center">
    <div className="text-4xl font-bold mb-2">30,000+</div>
    <div className="text-sm font-medium text-white/95">
      Students Empowered Across Disciplines
    </div>
  </div>

  <div className="w-[340px] h-[250px] bg-blue-800 text-white rounded-lg p-8 text-center flex flex-col justify-center">
    <div className="text-4xl font-bold mb-2">31+</div>
    <div className="text-sm font-medium text-white/95">
      Years of Academic Excellence
    </div>
  </div>

  <div className="w-[340px] h-[250px] bg-red-600 text-white rounded-lg p-8 text-center flex flex-col justify-center">
    <div className="text-4xl font-bold mb-2">1,200+</div>
    <div className="text-sm font-medium text-white/95">
      Highly Qualified Faculty Members
    </div>
  </div>

</div>

        </div>
      </section>

      {/* Programs Section */}
<section className="py-16 px-6 bg-white relative overflow-hidden bg-white">
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-start gap-12 relative">

    {/* Background Pen Image */}
<div className="absolute top-0 left-[-262px] h-full z-0 pointer-events-none ">
  <img
    src={penImage}
    alt="Pen illustration"
    className="h-full w-full object-cover"
  />
</div>



    {/* Content */}
    <div className="flex-1 relative z-10">
      <h2 className="font-aileron font-black text-[52px] leading-[52px] uppercase text-[#000000] mb-1">
        CHOOSE FROM OUR
      </h2>

      <h3 className="font-hello text-[79px] leading-[79px] text-[#D21417] mb-10 tracking-[-0.0479em]">
        Industry Aligned Programs
      </h3>

      <div className="space-y-8">
        <div>
          <h4 className="text-lg font-bold text-gray-900 mb-3">Undergraduate Programs</h4>
          <ul className="space-y-2 text-gray-700">
            <li>BCA</li>
            <li>BBA</li>
            <li>B. Tech. Computer Science & Engineering</li>
            <li>B. Tech. Computer Science & Engineering (AI ML)</li>
            <li>B. Tech. Computer Science & Engineering (Cyber Security)</li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-900 mb-3">Post Graduate Programs</h4>
          <ul className="space-y-2 text-gray-700">
            <li>MBA</li>
            <li>MCA</li>
            <li>M.TECH - CSE</li>
            <li>M.TECH - Civil Engineering</li>
          </ul>
        </div>
      </div>
    </div>

  </div>
</section>


      {/* Recruiters Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
  {/* "Where Top Recruiters" */}
  <h2 
    className="font-hello text-[#0D2E6B]" 
    style={{
      fontWeight: 300,
      fontSize: "90px",   // slightly kam from 130px
      lineHeight: "90px",
      letterSpacing: "0px"
    }}
  >
    Where Top Recruiters
  </h2>

  {/* "FIND TALENT" */}
  <h3 
    className="font-associate-sans font-bold text-[#D21417] uppercase" 
    style={{
      fontSize: "90px",   // slightly kam from 100px
      lineHeight: "90px",
      letterSpacing: "0px"
    }}
  >
    FIND TALENT
  </h3>
</div>

          {/* Find Talent Image */}
          <div className="w-full">
            <img
              src={findTalentImage}
              alt="Find Talent"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Alumni Working Across the World Section */}
    <section className="py-16 px-6 bg-[#1e3a5f] relative overflow-hidden">
  {/* Background Image */}
  <div className="absolute top-0 left-0 w-full h-[300px] md:h-[400px] lg:h-[500px] z-0 overflow-hidden">
    <img
      src={group}  
      alt="Group Background"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Content Overlay */}
  <div className="relative z-10 max-w-6xl mx-auto">
    <h2
      className="text-center uppercase mb-12"
      style={{
        fontFamily: "Aileron, sans-serif",
        fontWeight: 900,
        fontSize: "42px",
        lineHeight: "48px",
        letterSpacing: "0.49%",
        color: "#FFAE00",
      }}
    >
      100000+ ALUMNI WORKING ACROSS THE WORLD
    </h2>

    {/* Carousel Container */}
    <div className="relative">
      {/* Left Arrow */}
      <button
        onClick={prevAlumniSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hover:bg-white/30 rounded-full p-3 text-white transition-all"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Carousel Content - 4 logos */}
      <div className="overflow-hidden px-16">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${alumniCarouselIndex * (100 / 4)}%)`,
          }}
        >
          {alumniCompanies.map((company, index) => (
            <div key={index} className="min-w-[25%] flex-shrink-0 px-3">
             <div className="bg-white rounded-lg shadow-lg p-5 min-h-[150px] flex items-center justify-center">
              <img
                src={company.logo}
                alt={company.name}
                className="max-w-full max-h-20 object-contain"
              />
            </div>

            </div>
          ))}
        </div>
      </div>

      {/* Right Arrow */}
      <button
      onClick={nextAlumniSlide}
      className="absolute -right-9 top-1/2 -translate-y-1/2 z-30 hover:bg-white/30 rounded-full p-3 text-white transition-all"
      aria-label="Next slide"
    >

        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</section>

      {/* Success Stories Section */}
<section className="py-16 px-6 bg-white relative overflow-visible">
  <div className="max-w-6xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">

      {/* LEFT IMAGE */}
     {/* LEFT IMAGE */}
<div className="relative bg-red-600 h-[650px] flex items-end justify-center overflow-visible">

  {/* Left Arrow */}
  <button
    onClick={prevSuccessStory}
    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-3"
  >
    <img src={left} alt="Left arrow" className="w-5 h-5" />
  </button>

  {/* Girl Image */}
  <img
    src={successStoriesImage}
    alt="Success Story"
    className="absolute bottom-0 w-full max-h-[700px] object-contain -translate-y-1"
  />
</div>


      {/* RIGHT CONTENT */}
      <div className="relative flex flex-col justify-center bg-white p-8 lg:p-12 bg-[#E2E2E2]">

        <button
          onClick={nextSuccessStory}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20"
        >
          <img src={right} alt="Right arrow" className="w-5 h-5" />
        </button>

       <div className='mb-9'>
               <h2 className="font-hello text-red-600 mb-2 text-[48px] whitespace-nowrap">
              Success Stories
            <br/>
            <span className="font-manrope text-gray-900 uppercase mb-4 text-[28px] whitespace-nowrap">
              That Need No Introduction
            </span>
            </h2>
       </div>

        <div className="bg-[#0D2E6B] mb-6 w-1/2 h-[1px] mb-5" />

        <div className="my-6">
          <div className="bg-[#0D2E6B] inline-flex p-2 rounded-full mb-3">
            <img src={llogo} className="w-6 h-6" />
          </div>

          <p className="text-gray-700 text-base mb-3">
            {successStories[successStoryIndex].quote}
          </p>

          <div className="flex justify-end">
            <div className="bg-[#0D2E6B] inline-flex p-2 rounded-full">
              <img src={llogo} className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p className="font-bold text-gray-900 text-lg">
            {successStories[successStoryIndex].name}
          </p>
          <p className="text-gray-600">
            {successStories[successStoryIndex].company}
          </p>
        </div>

      </div>
    </div>
  </div>
</section>



      {/* Life at IIMT University Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 text-center mb-12">
            Life at <span className="text-red-600 font-bold">IIMT UNIVERSITY</span>
          </h2>

          {/* Image Gallery Grid - 5 square images */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[life1, life2, life3, life4, life5].map((image, index) => (
              <div
                key={index}
                className="aspect-square rounded-lg overflow-hidden shadow-md bg-white"
              >
                <img
                  src={image}
                  alt={`Life at IIMT University ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <button className="w-full py-4 bg-[#0D2E6B] hover:bg-blue-800 text-white font-bold uppercase tracking-wider rounded-lg transition-colors text-lg">
            ADMISSIONS OPEN FOR 2026
          </button>
          <button className="w-full py-4 bg-[#D21417] hover:bg-red-700 text-white font-bold uppercase tracking-wider rounded-lg transition-colors text-lg">
            APPLY NOW
          </button>
        </div>
      </section>
    </div>
  )
}

export default App

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>IIMT University Greater Noida - Admissions 2026-27</title>

<!-- fonts  -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">

  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Inter', sans-serif;
}

.font-script {
  font-family: 'Dancing Script', cursive;
}

agr google font per vo na ho available toh us sai related lga den a
dont just choose a college mai  choose a future mai b, 2026-27 jo 30000+ vale box hai 3no per b , choose from our , 1000+ alumni working,Admissions Open for 2026, Apply now  =>Aileron
join IIMT university vale mai , for over 30 years, IIMT is sare mai b, udegraduate post graduate or bca, mba valo sab mai b ,  My experience with IIMT University’s placement cell was outstanding! They genuinely is sare per b , Ayush CapitalVi=>  Manrope
industry aligned program, where top recruties vale pe b, Success Stories
That Need No Introduction, Life at IIMT universit=> Hello Valentica
find talent per =>
Associate Sans

sara code same rhe bus font change krdo jo google font per is sai available ho or baake sab code same rhe jiss per jo diya hai vhe use kero or kuj change nhe kerna hai 


  -->
