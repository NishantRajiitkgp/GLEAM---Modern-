import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Star, ArrowUpRight, Play, MapPin, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const reviews = [
  {
    id: 1,
    name: "SARAH L.",
    initial: "S",
    text: "\"I had my interior detailing done at Gleam, and they did an incredible job! My car looks and smells like new again. The attention to detail and the level of cleanliness they achieved exceeded my expectations.\"",
    car: "AUDI TT / Ceramic Coating",
    image: "/review-sarah.jpeg"
  },
  {
    id: 2,
    name: "MICHAEL T.",
    initial: "M",
    text: "\"The paint correction service is absolutely phenomenal. My 5-year-old car looks like it just rolled out of the showroom. The team was professional and the results speak for themselves.\"",
    car: "BMW M4 / Paint Correction",
    image: "/review-michael.jpeg"
  },
  {
    id: 3,
    name: "DAVID W.",
    initial: "D",
    text: "\"I've tried many detailing services in Colorado, but Gleam is by far the best. Their attention to detail is unmatched. The ceramic coating they applied has kept my car looking pristine for months.\"",
    car: "PORSCHE 911 / Full Detailing",
    image: "/review-david.jpeg"
  }
];

const vehiclePrices: Record<string, number> = {
  'Sedan': 229,
  'SUV': 259,
  'Pickup': 279,
  'Minivan': 289,
  'Large SUV': 319
};

const complexServices = [
  {
    title: "Ceramic Coating",
    desc: "A protective liquid polymer applied to a vehicle's exterior, bonding with the paint to form a highly durable, hydrophobic shield that ensures long-lasting protection and a brilliant, glossy shine.",
    image: "/service-ceramic.jpeg"
  },
  {
    title: "Paint Correction",
    desc: "A professional process that restores and enhances vehicle paint by carefully removing swirl marks, scratches, oxidation, and other imperfections using advanced tools and refined techniques.",
    image: "/service-paint.jpeg"
  },
  {
    title: "Exterior Wash",
    desc: "This includes a thorough exterior cleaning of the car's body, removing dirt, dust, and grime. It typically involves careful hand washing, using high-quality car wash soap, and properly drying the vehicle.",
    image: "/service-exterior.jpeg"
  }
];

const pricingCards = [
  { price: "$229", title: "Ceramic Coating", desc: "Ceramic coating bonds with paint to create a durable, protective hydrophobic shield for lasting protection and glossy shine.", bg: "bg-[#111]", text: "text-white", accent: "text-[#E23232]" },
  { price: "$59", title: "Gleam & Dash", desc: "Protect your car's paint with durable ceramic coating that resists scratches, UV rays, and chemicals while boosting gloss.", bg: "bg-[#E23232]", text: "text-black", accent: "text-black" },
  { price: "$89", title: "Polish It", desc: "Renew your car's brilliance with expert polishing that clears swirl marks, scratches, and oxidation for a sleek glossy finish.", bg: "bg-[#111]", text: "text-white", accent: "text-[#E23232]" }
];

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState('Sedan');
  
  const containerRef = useRef(null);
  const collageRef = useRef(null);
  
  const { scrollYProgress: heroScroll } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const { scrollYProgress: collageScroll } = useScroll({
    target: collageRef,
    offset: ["start end", "center center"]
  });

  const heroY = useTransform(heroScroll, [0, 1], [0, 300]);
  const x1 = useTransform(collageScroll, [0, 1], ["-200%", "-120%"]);
  const x2 = useTransform(collageScroll, [0, 1], ["-80%", "-40%"]);
  const x3 = useTransform(collageScroll, [0, 1], ["80%", "40%"]);
  const x4 = useTransform(collageScroll, [0, 1], ["200%", "120%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-[#E23232] selection:text-white overflow-x-clip" ref={containerRef}>
      <div className="noise"></div>
      
      {/* Custom Cursor */}
      <motion.div 
        className="cursor-dot hidden md:block"
        animate={{ x: mousePosition.x, y: mousePosition.y, scale: isHovering ? 0 : 1 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />
      <motion.div 
        className="cursor-outline hidden md:block"
        animate={{ 
          x: mousePosition.x, y: mousePosition.y,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? "#E23232" : "rgba(255,255,255,0.5)"
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="font-['Anton'] text-2xl tracking-widest uppercase relative cursor-pointer inline-block" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
          GLEAM
          <svg width="100%" height="10" viewBox="0 0 80 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -top-3 left-0 w-full">
            <path d="M2 8 C 15 1, 35 -1, 55 3 C 65 5, 75 7, 78 8" stroke="#E23232" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
        <div className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-widest">
          {['Services', 'Work', 'About', 'Pricing'].map((item) => (
            <a key={item} href="#" className="hover:text-[#E23232] transition-colors" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>{item}</a>
          ))}
        </div>
        <button 
          className="hidden md:block font-mono text-xs uppercase tracking-widest border border-white/30 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all"
          onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}
        >
          Book Now
        </button>
        <button className="md:hidden text-white"><Menu /></button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 overflow-hidden">
        {/* Video Background */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
          {/* Dark overlay so text stays legible */}
          <div className="absolute inset-0 bg-[#050505]/40" />
          {/* Left vignette to blend into page bg */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #050505 20%, rgba(5,5,5,0.6) 50%, transparent 70%)' }} />
          {/* Bottom vignette */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #050505 0%, transparent 25%)' }} />
        </motion.div>
        
        <div className="relative z-10 max-w-[1600px] mx-auto w-full flex flex-col gap-10">
          <div className="w-full">
            <div className="overflow-hidden">
              <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="text-[15vw] lg:text-[10vw] font-['Anton'] leading-[0.8] uppercase tracking-tighter">
                Automotive
              </motion.h1>
            </div>
            <div className="overflow-hidden flex items-center gap-4 md:gap-6">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-[#E23232] flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-6 h-6 md:w-10 md:h-10 text-white" />
              </motion.div>
              <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="text-[15vw] lg:text-[10vw] font-['Anton'] leading-[0.8] uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: "2px white" }}>
                Perfection
              </motion.h1>
            </div>
          </div>

          {/* Hero Booking Widget */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="w-full max-w-xl border border-white/20 p-8 rounded-3xl backdrop-blur-md bg-black/40" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <div className="flex items-center gap-4 border-b border-white/20 pb-6 mb-6">
              <MapPin className="text-[#E23232] w-6 h-6 shrink-0" />
              <input type="text" placeholder="ENTER YOUR ADDRESS" className="bg-transparent outline-none font-mono text-sm w-full uppercase placeholder:text-white/30 text-white" />
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              {Object.keys(vehiclePrices).map((vehicle) => (
                <button
                  key={vehicle}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`px-5 py-2.5 font-mono text-xs uppercase tracking-wider rounded-full border transition-all ${selectedVehicle === vehicle ? 'bg-[#E23232] border-[#E23232] text-white' : 'border-white/20 text-white/60 hover:border-white hover:text-white'}`}
                >
                  {vehicle}
                </button>
              ))}
            </div>
            <div className="flex justify-between items-end">
              <span className="font-mono text-xs text-white/50 uppercase tracking-widest mb-2">Full Detail From</span>
              <span className="font-['Anton'] text-6xl text-[#E23232] leading-none">${vehiclePrices[selectedVehicle]}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-8 border-y border-white/10 overflow-hidden bg-[#E23232] text-black flex">
        <div className="marquee-content flex gap-10 items-center">
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-4xl md:text-6xl font-['Anton'] uppercase whitespace-nowrap tracking-wide">Drive Clean. Drive Proud.</span>
              <Star className="w-8 h-8 fill-black shrink-0" />
            </React.Fragment>
          ))}
        </div>
        <div className="marquee-content flex gap-10 items-center" aria-hidden="true">
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-4xl md:text-6xl font-['Anton'] uppercase whitespace-nowrap tracking-wide">Drive Clean. Drive Proud.</span>
              <Star className="w-8 h-8 fill-black shrink-0" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Belief Section (Collage) */}
      <section className="py-32 px-6 overflow-hidden relative border-b border-white/10">
        <div className="max-w-[1600px] mx-auto text-center">
          <h2 className="text-5xl md:text-7xl lg:text-[8rem] font-['Anton'] uppercase leading-[0.9] mb-24">
            More than<br/>just a rinse.
          </h2>
          
          <div ref={collageRef} className="flex justify-center items-center h-[300px] lg:h-[450px] relative mb-24 w-full max-w-5xl mx-auto">
            <motion.img style={{ x: x1 }} src="/collage-1.jpeg" alt="Detail 1" className="absolute w-[160px] lg:w-[280px] h-[220px] lg:h-[380px] object-cover border-[4px] border-[#222] grayscale hover:grayscale-0 hover:z-50 transition-all duration-500 -rotate-[15deg] z-10" />
            <motion.img style={{ x: x2 }} src="/collage-2.jpeg" alt="Detail 2" className="absolute w-[160px] lg:w-[280px] h-[220px] lg:h-[380px] object-cover border-[4px] border-[#222] grayscale hover:grayscale-0 hover:z-50 transition-all duration-500 -rotate-[5deg] z-20" />
            <motion.img style={{ x: x3 }} src="/collage-3.jpeg" alt="Detail 3" className="absolute w-[160px] lg:w-[280px] h-[220px] lg:h-[380px] object-cover border-[4px] border-[#222] grayscale hover:grayscale-0 hover:z-50 transition-all duration-500 rotate-[5deg] z-40" />
            <motion.img style={{ x: x4 }} src="/collage-4.jpeg" alt="Detail 4" className="absolute w-[160px] lg:w-[280px] h-[220px] lg:h-[380px] object-cover border-[4px] border-[#222] grayscale hover:grayscale-0 hover:z-50 transition-all duration-500 rotate-[15deg] z-30" />
          </div>

          <p className="font-serif italic text-2xl md:text-4xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-16">
            We combine advanced detailing techniques, premium products, and a customer-first approach to deliver results that truly stand out.
          </p>
        </div>
      </section>

      {/* Complex Services Section */}
      <section className="py-32 px-6 md:px-12 border-b border-white/10 relative">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-20">
          {/* Sticky Left */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 self-start">
            <h2 className="text-6xl md:text-8xl font-['Anton'] uppercase leading-[0.9] mb-8">Complex<br/>Services</h2>
            <p className="font-mono text-sm text-white/50 uppercase tracking-widest leading-relaxed mb-10 max-w-sm">
              Gleam offers a range of customizable services to cater to your specific needs.
            </p>
            <button className="font-mono text-xs uppercase tracking-widest border border-white/30 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              View All Services
            </button>
          </div>

          {/* Scrolling Right */}
          <div className="lg:w-2/3 flex flex-col gap-32">
            {complexServices.map((service, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-10 group cursor-pointer" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                <div className="w-full md:w-1/2 overflow-hidden rounded-2xl">
                  <img src={service.image} alt={service.title} className="w-full aspect-[4/5] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <span className="font-mono text-xs text-[#E23232] mb-4">0{idx + 1} // SERVICE</span>
                  <h3 className="text-4xl md:text-5xl font-['Anton'] uppercase mb-6 group-hover:text-[#E23232] transition-colors">{service.title}</h3>
                  <p className="font-serif italic text-xl text-white/60 mb-10 leading-relaxed">{service.desc}</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <span className="font-mono text-sm uppercase tracking-widest">View Details</span>
                    <div className="h-[1px] w-12 bg-white/30 group-hover:w-24 group-hover:bg-[#E23232] transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mastered Art Section */}
      <section className="py-32 px-6 md:px-12 bg-[#E23232] text-black">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-6xl md:text-8xl font-['Anton'] uppercase leading-[0.9] mb-10">
              Mastered<br/>the art of<br/>detailing
            </h2>
            <p className="font-serif italic text-2xl text-black/70 max-w-md">
              With years of dedication, we've perfected the craft of car detailing, delivering unmatched care and precision.
            </p>
          </div>
          
          <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="border border-black/20 p-10 rounded-3xl group hover:bg-black hover:border-black transition-all duration-300 cursor-default">
              <h3 className="text-7xl font-['Anton'] mb-4 group-hover:text-[#E23232] transition-colors duration-300">12+</h3>
              <p className="font-mono text-sm uppercase tracking-widest font-bold group-hover:text-white transition-colors duration-300">Years Experience</p>
            </div>
            <div className="border border-black/20 p-10 rounded-3xl group hover:bg-black hover:border-black transition-all duration-300 cursor-default">
              <h3 className="text-7xl font-['Anton'] mb-4 group-hover:text-[#E23232] transition-colors duration-300">5k+</h3>
              <p className="font-mono text-sm uppercase tracking-widest font-bold group-hover:text-white transition-colors duration-300">Cars Detailed</p>
            </div>
            <div className="md:col-span-2 border border-black/20 p-10 rounded-3xl flex flex-col md:flex-row gap-10 items-start md:items-center group hover:bg-black hover:border-black transition-all duration-300 cursor-default">
              <div className="w-16 h-16 rounded-full bg-black group-hover:bg-[#E23232] flex items-center justify-center shrink-0 transition-colors duration-300">
                <Star className="w-8 h-8 text-[#E23232] fill-[#E23232] group-hover:text-black group-hover:fill-black transition-colors duration-300" />
              </div>
              <div>
                <h4 className="text-2xl font-['Anton'] uppercase mb-2 group-hover:text-white transition-colors duration-300">High-End Equipment</h4>
                <p className="font-sans font-medium text-black/70 group-hover:text-white/70 transition-colors duration-300">We use advanced tools, eco-friendly products, and modern techniques to ensure the absolute highest level of quality.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-32 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-6xl md:text-8xl font-['Anton'] uppercase leading-[0.9]">Select<br/>Services</h2>
            <button className="font-mono text-xs uppercase tracking-widest border border-white/30 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              View All Packages
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingCards.map((card, idx) => (
              <div
                key={idx}
                className={`${card.bg} ${card.text} p-12 rounded-3xl flex flex-col h-[500px] border border-white/10 transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-2 cursor-default`}
                onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}
              >
                <h3 className={`text-7xl font-['Anton'] mb-6 ${card.accent}`}>{card.price}</h3>
                <h4 className="text-3xl font-['Anton'] uppercase mb-6">{card.title}</h4>
                <p className="font-serif italic text-lg opacity-70 mb-12 flex-grow">{card.desc}</p>
                <button className={`font-mono text-xs uppercase tracking-widest border ${card.bg === 'bg-[#E23232]' ? 'border-black hover:bg-black hover:text-[#E23232]' : 'border-white/30 hover:bg-white hover:text-black'} px-8 py-4 rounded-full transition-all self-start`}>
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Slider */}
      <section className="py-32 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl">
              <img src={reviews[currentReview].image} alt="Client" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-10 -right-10 w-32 h-32 bg-[#E23232] rounded-full flex items-center justify-center text-black font-['Anton'] text-5xl rotate-12">
              "
            </div>
          </div>
          
          <div className="lg:w-1/2 flex flex-col min-h-[400px]">
            <h2 className="text-sm font-mono uppercase tracking-widest text-[#E23232] mb-10">Client Reviews</h2>
            
            <div key={currentReview} className="animate-[fadeIn_0.5s_ease-in-out] flex-grow">
              <p className="font-serif italic text-3xl md:text-5xl text-white/90 leading-tight mb-12">
                {reviews[currentReview].text}
              </p>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 rounded-full bg-[#222] flex items-center justify-center font-['Anton'] text-3xl text-[#E23232]">
                  {reviews[currentReview].initial}
                </div>
                <div>
                  <h3 className="text-2xl font-['Anton'] uppercase tracking-wide">{reviews[currentReview].name}</h3>
                  <p className="font-mono text-xs text-white/50 uppercase tracking-widest mt-1">{reviews[currentReview].car}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button onClick={prevReview} className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={nextReview} className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-32 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img src="/booking-bg.jpeg" alt="Bg" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="max-w-[1000px] mx-auto relative z-10 bg-black/10 backdrop-blur-sm border border-white/10 p-10 md:p-20 rounded-[3rem]" style={{ boxShadow: '0 8px 64px 0 rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.06)' }}>
          <h2 className="text-6xl md:text-8xl font-['Anton'] uppercase leading-[0.9] mb-4 text-center">Book an<br/><span className="text-[#E23232]">Appointment</span></h2>
          <p className="font-mono text-sm text-white/50 uppercase tracking-widest text-center mb-16">Ready for a spotless ride? Let's get started.</p>
          
          <form className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row gap-8">
              <input type="text" placeholder="FULL NAME" className="w-full bg-transparent border-b border-white/40 py-4 font-mono text-sm uppercase outline-none focus:border-[#E23232] transition-colors text-white placeholder:text-white" />
              <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-transparent border-b border-white/40 py-4 font-mono text-sm uppercase outline-none focus:border-[#E23232] transition-colors text-white placeholder:text-white" />
            </div>
            <div className="flex flex-col md:flex-row gap-8">
              <input type="tel" placeholder="PHONE NUMBER" className="w-full bg-transparent border-b border-white/40 py-4 font-mono text-sm uppercase outline-none focus:border-[#E23232] transition-colors text-white placeholder:text-white" />
              <input type="text" placeholder="VEHICLE MAKE/MODEL" className="w-full bg-transparent border-b border-white/40 py-4 font-mono text-sm uppercase outline-none focus:border-[#E23232] transition-colors text-white placeholder:text-white" />
            </div>
            <textarea placeholder="ADDITIONAL REQUESTS" rows={4} className="w-full bg-transparent border-b border-white/40 py-4 font-mono text-sm uppercase outline-none focus:border-[#E23232] transition-colors text-white placeholder:text-white resize-none"></textarea>
            
            <button type="button" className="bg-[#E23232] text-white font-['Anton'] text-2xl uppercase tracking-wider py-6 px-10 rounded-full hover:bg-white hover:text-black transition-all mt-8" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              Submit Request
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-32 pb-10 px-6 md:px-12 border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col items-center text-center mb-32">
            <div className="font-['Anton'] text-2xl tracking-widest uppercase relative cursor-pointer inline-block mb-12">
              GLEAM
              <svg width="100%" height="10" viewBox="0 0 80 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -top-3 left-0 w-full">
                <path d="M2 8 C 15 1, 35 -1, 55 3 C 65 5, 75 7, 78 8" stroke="#E23232" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            <h2 className="text-5xl md:text-[7rem] font-['Anton'] uppercase leading-[0.9] mb-12 max-w-5xl">
              TURN EVERY RIDE INTO A STATEMENT
            </h2>
            <button className="font-mono text-sm uppercase tracking-widest border border-white/30 px-10 py-5 rounded-full hover:bg-white hover:text-black transition-all" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              Talk to Support Team
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16 font-mono text-xs uppercase tracking-widest text-white/50">
            <div>
              <h3 className="text-white mb-6 font-bold">Navigation</h3>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-[#E23232] transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-[#E23232] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#E23232] transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white mb-6 font-bold">Location</h3>
              <ul className="space-y-4">
                <li>4517 Washington Ave.</li>
                <li>Manchester, KY 39495</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white mb-6 font-bold">Contact</h3>
              <ul className="space-y-4">
                <li>(406) 555-0120</li>
                <li>hello@gleam.com</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white mb-6 font-bold">Hours</h3>
              <ul className="space-y-4">
                <li>Mon - Fri: 9AM - 6PM</li>
                <li>Sat - Sun: Closed</li>
              </ul>
            </div>
          </div>

          <div className="mt-24 text-center font-mono text-xs text-white/30 uppercase tracking-widest">
            © 2026 Gleam. All rights reserved. Designed by AI.
          </div>
        </div>
      </footer>
    </div>
  );
}
