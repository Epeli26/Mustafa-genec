/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Search, Menu, MapPin, Phone, Mail, Instagram, Facebook, ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { ContainerScroll } from './components/ui/container-scroll-animation';
import { AuroraBackground } from './components/ui/aurora-background';
import { Hero } from './components/ui/animated-hero';

const WHATSAPP_LINK = "https://wa.me/905551490731";

type Property = {
  id: string;
  title: string;
  price: string;
  status: string;
  mainImage: string;
  gallery: string[];
  beds: number;
  baths: number;
  sqm: number;
  description: string;
};

const FEATURED_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Sol Garden Residence',
    price: '€250,000',
    status: 'For Sale',
    mainImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
    ],
    beds: 2, baths: 1, sqm: 85,
    description: 'A beautiful modern apartment located in the heart of Sol Garden Residence. Features a large communal pool, fitness center, and is just a 5-minute walk to the beach.'
  },
  {
    id: '2',
    title: 'Oba Beachfront Villa',
    price: '€1,200 / mo',
    status: 'For Rent',
    mainImage: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800'
    ],
    beds: 4, baths: 3, sqm: 220,
    description: 'Stunning beachfront villa in Oba with panoramic Mediterranean views. Includes a private pool, lush garden, and direct beach access.'
  },
  {
    id: '3',
    title: 'Alanya City Center Flat',
    price: '€150,000',
    status: 'Pending',
    mainImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1e5250ce07?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800'
    ],
    beds: 1, baths: 1, sqm: 60,
    description: 'Sleek and modern flat right in the bustling center of Alanya. Perfect for a holiday home or rental investment. Walking distance to all amenities.'
  },
  {
    id: '4',
    title: 'Luxury Penthouse Oba',
    price: '€450,000',
    status: 'For Sale',
    mainImage: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600566753086-00f18efc2291?auto=format&fit=crop&q=80&w=800'
    ],
    beds: 3, baths: 2, sqm: 180,
    description: 'Breathtaking luxury penthouse in Oba featuring a massive wrap-around terrace with unobstructed sea and castle views. High-end finishes throughout, smart home technology, and exclusive access to premium complex amenities.'
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-secondary text-charcoal">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className={`font-primary text-2xl tracking-widest font-semibold ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
            MUSTAFA <span className="font-light">GENC</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <div className={`flex items-center border-b ${isScrolled ? 'border-charcoal/30' : 'border-white/50'} pb-1`}>
              <Search size={16} className={`mr-2 ${isScrolled ? 'text-charcoal' : 'text-white'}`} />
              <input 
                type="text" 
                placeholder="Search by Address, City, or Neighborhood" 
                className={`bg-transparent border-none outline-none text-sm w-64 ${isScrolled ? 'text-charcoal placeholder-charcoal/50' : 'text-white placeholder-white/70'}`}
              />
            </div>
            <div className={`flex space-x-6 text-sm tracking-widest uppercase ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
              <a href="#properties" className="hover:text-gold transition-colors">Properties</a>
              <a href="#neighborhoods" className="hover:text-gold transition-colors">Neighborhoods</a>
              <a href="#about" className="hover:text-gold transition-colors">About</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors flex items-center gap-1">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>
          
          <button className={`md:hidden ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <AuroraBackground>
        <Hero />
      </AuroraBackground>

      {/* About Section */}
      <section id="about" className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-primary text-4xl md:text-5xl tracking-widest mb-8 uppercase">
              Mustafa Genc <br/> Real Estate
            </h2>
            <div className="space-y-6 text-lg text-charcoal/80 leading-relaxed">
              <p>
                With a passion for real estate and a deep knowledge of the Alanya & Oba areas, Mustafa Genç helps clients find their perfect property by combining personalized service, quality listings, and years of local market insight.
              </p>
              <p>
                From beach-close residences in Sol Garden Residence to investment-friendly apartments and homes ready for move-in, Mustafa brings trust, comfort and professionalism to every client interaction.
              </p>
              <p className="italic">
                Contact him directly via WhatsApp for the fastest, most personal service.
              </p>
            </div>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-10 border border-charcoal px-8 py-3 tracking-widest text-sm uppercase hover:bg-charcoal hover:text-white transition-colors"
            >
              Contact Mustafa
            </a>
          </div>
          <div className="relative h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" 
              alt="Luxury Interior" 
              className="w-full h-full object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Scroll Animation Section */}
      <section className="bg-white">
        <div className="flex flex-col overflow-hidden">
          <ContainerScroll
            titleComponent={
              <>
                <h1 className="text-4xl font-semibold text-charcoal mb-8">
                  Experience the beauty of <br />
                  <span className="text-4xl md:text-[6rem] font-primary font-bold mt-1 leading-none">
                    Sol Garden Residence
                  </span>
                </h1>
              </>
            }
          >
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1400"
              alt="Sol Garden Residence"
              className="mx-auto rounded-2xl object-cover h-full w-full object-center"
              draggable={false}
            />
          </ContainerScroll>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6 relative">
          <h2 className="font-primary text-3xl tracking-widest uppercase mb-16">Testimonials</h2>
          
          <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[200px] font-primary text-sand/50 leading-none z-0 select-none">
            &ldquo;
          </div>
          
          <div className="relative z-10 flex items-center justify-between">
            <button className="p-2 border border-charcoal/20 hover:border-charcoal transition-colors rounded-full text-charcoal/50 hover:text-charcoal cursor-pointer">
              <ChevronLeft size={24} />
            </button>
            
            <div className="px-8">
              <p className="text-xl md:text-2xl italic leading-relaxed mb-8">
                "Personal, Fast & Trusted Real Estate Support — Direct with Mustafa. He helped us find the perfect apartment in Sol Garden Residence, making the entire process seamless and stress-free. His knowledge of the Oba area is unmatched."
              </p>
              <p className="font-primary text-xl tracking-wider">
                — Sarah & Michael T.
              </p>
            </div>
            
            <button className="p-2 border border-charcoal/20 hover:border-charcoal transition-colors rounded-full text-charcoal/50 hover:text-charcoal cursor-pointer">
              <ChevronRight size={24} />
            </button>
          </div>
          
          <button className="mt-16 border border-charcoal px-8 py-3 tracking-widest text-sm uppercase hover:bg-charcoal hover:text-white transition-colors cursor-pointer">
            View All
          </button>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="py-24 bg-sand/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-primary text-3xl tracking-widest uppercase text-center mb-16">Featured Properties</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FEATURED_PROPERTIES.map((property) => (
              <div 
                key={property.id} 
                className="group relative overflow-hidden cursor-pointer h-[400px]"
                onClick={() => setSelectedProperty(property)}
              >
                <img src={property.mainImage} alt={property.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-1 text-xs font-bold tracking-widest uppercase">
                  {property.status}
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-white">
                  <h3 className="font-primary text-2xl tracking-wider">{property.title}</h3>
                  <p className="text-xl font-light">{property.price}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-[2px]">
                  <span className="border border-white text-white px-6 py-2 tracking-widest text-sm uppercase">View Details</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 flex justify-center">
            <button className="border border-charcoal px-8 py-3 tracking-widest text-sm uppercase hover:bg-charcoal hover:text-white transition-colors cursor-pointer">
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section id="neighborhoods" className="py-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-4">
          <h2 className="font-primary text-3xl tracking-widest uppercase text-center mb-16">Neighborhoods</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Alanya Center", img: "https://images.unsplash.com/photo-1542361345-89e58247f2d5?auto=format&fit=crop&q=80&w=800" },
              { name: "Oba", img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800" },
              { name: "Sol Garden", img: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=800" },
              { name: "Mahmutlar", img: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=800" },
              { name: "Cleopatra Beach", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800" },
              { name: "Kestel", img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&q=80&w=800" }
            ].map((hood, i) => (
              <div key={i} className="group relative h-[300px] overflow-hidden cursor-pointer">
                <img src={hood.img} alt={hood.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-white font-primary text-2xl tracking-widest uppercase">{hood.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work With Us (Call to Action) */}
      <section className="relative py-32 flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534008897995-27a23e859048?auto=format&fit=crop&q=80&w=2000" 
            alt="Coastal Aerial" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 bg-charcoal/90 backdrop-blur-md text-white p-12 md:p-16 max-w-3xl mx-4 border border-white/10">
          <h2 className="font-primary text-3xl md:text-4xl tracking-widest uppercase mb-6">Work With Us</h2>
          <p className="text-lg italic font-light mb-10 text-white/80">
            Quality Homes in Prime Locations — Beach, Comfort & Investment-Ready. Our goal is to make it a seamless and enjoyable experience.
          </p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-block border border-white px-10 py-3 tracking-widest text-sm uppercase hover:bg-white hover:text-charcoal transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] text-white/70 py-20 text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            {/* Column 1 */}
            <div>
              <h4 className="font-primary text-white text-xl tracking-widest uppercase mb-6">Alanya & Oba</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition-colors">Alanya Homes For Sale</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Oba Apartments For Sale</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sol Garden Rentals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investment Properties</a></li>
              </ul>
            </div>
            
            {/* Column 2 */}
            <div>
              <h4 className="font-primary text-white text-xl tracking-widest uppercase mb-6">Mustafa Genc</h4>
              <p className="mb-4 leading-relaxed">
                An exceptional real estate service representing properties of distinction in the Alanya, Oba, and greater Antalya region.
              </p>
              <p className="leading-relaxed">
                Dedicated to providing personal, fast, and trusted support for all your real estate needs.
              </p>
            </div>
            
            {/* Column 3 */}
            <div>
              <h4 className="font-primary text-white text-xl tracking-widest uppercase mb-6">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Phone size={16} />
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">+90 555 149 07 31</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} />
                  <a href="mailto:info@mustafagenc.com" className="hover:text-white transition-colors">info@mustafagenc.com</a>
                </li>
                <li className="flex items-start gap-3 mt-4">
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  <span>Oba Mahallesi, Sol Garden Residence<br/>Alanya, Antalya, Turkey</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-primary text-2xl tracking-widest text-white">
              MUSTAFA <span className="font-light">GENC</span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div className="text-center mt-12 text-xs text-white/40">
            <p>&copy; {new Date().getFullYear()} Mustafa Genc Real Estate. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Property Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProperty(null)}>
          <div 
            className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm relative flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full transition-colors shadow-sm"
            >
              <X size={20} className="text-charcoal" />
            </button>
            
            <div className="w-full md:w-1/2 h-[300px] md:h-auto relative">
              <img src={selectedProperty.mainImage} alt={selectedProperty.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 text-xs font-bold tracking-widest uppercase">
                {selectedProperty.status}
              </div>
            </div>
            
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
              <h2 className="font-primary text-3xl md:text-4xl tracking-widest mb-2">{selectedProperty.title}</h2>
              <p className="text-2xl font-light text-charcoal/70 mb-8">{selectedProperty.price}</p>
              
              <div className="flex gap-6 mb-8 border-y border-charcoal/10 py-4">
                <div className="text-center">
                  <p className="font-bold text-xl">{selectedProperty.beds}</p>
                  <p className="text-xs tracking-widest uppercase text-charcoal/50">Beds</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl">{selectedProperty.baths}</p>
                  <p className="text-xs tracking-widest uppercase text-charcoal/50">Baths</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-xl">{selectedProperty.sqm}</p>
                  <p className="text-xs tracking-widest uppercase text-charcoal/50">Sq M</p>
                </div>
              </div>
              
              <p className="text-charcoal/80 leading-relaxed mb-8 flex-grow">
                {selectedProperty.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {selectedProperty.gallery.slice(1, 3).map((img, idx) => (
                  <img key={idx} src={img} alt="Gallery" className="w-full h-32 object-cover rounded-sm shadow-sm" />
                ))}
              </div>
              
              <a 
                href={`${WHATSAPP_LINK}?text=Hi Mustafa, I'm interested in the ${selectedProperty.title} (${selectedProperty.price}).`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-charcoal text-white text-center py-4 tracking-widest text-sm uppercase hover:bg-gold transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} /> Contact About Property
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
