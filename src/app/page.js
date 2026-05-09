import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, FlaskConical, Map, TrendingUp, Handshake } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full bg-medical-white">

      {/* Hero Section */}
      <section id="home" className="relative bg-clinical-teal py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-clinical-teal to-white/40" />
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[140%] bg-white/20 blur-3xl transform rotate-12 rounded-full" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <span className="inline-block py-1 px-3 rounded-full bg-medical-white text-xs font-semibold tracking-wider text-deep-slate mb-6 shadow-sm border border-gray-100">
            PREMIUM DERMA PCD FRANCHISE
          </span>
          <h1 className="text-5xl md:text-7xl font-light text-deep-slate tracking-tight mb-8 leading-tight max-w-4xl">
            <span className="font-semibold">Exclusive Distribution.</span><br />
            <span className="italic text-deep-slate/80">Clinical Performance.</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-deep-slate/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Partner with Barekyne for high-margin, clinically proven vegan skincare. Exclusive territorial distribution available for pharmacies, wholesalers, and clinics with minimal order value.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/franchise" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-sm text-medical-white bg-deep-slate hover:bg-deep-slate/90 transition-all shadow-md group">
              Become a Partner
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-sm text-deep-slate bg-transparent border border-deep-slate/20 hover:bg-deep-slate/5 transition-all">
              Request Price List
            </Link>
          </div>
        </div>
      </section>

      {/* B2B Features Banner */}
      <section className="bg-medical-white border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-light text-deep-slate tracking-tight">Why Partner With Us?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Map className="w-8 h-8 text-deep-slate mb-4" strokeWidth={1.5} />
              <h3 className="text-sm font-semibold tracking-widest uppercase mb-2">Exclusive Territories</h3>
              <p className="text-sm text-gray-500">Dedicated regional distribution to minimize direct competition.</p>
            </div>
            <div className="flex flex-col items-center">
              <Handshake className="w-8 h-8 text-deep-slate mb-4" strokeWidth={1.5} />
              <h3 className="text-sm font-semibold tracking-widest uppercase mb-2">Low Minimal Order</h3>
              <p className="text-sm text-gray-500">Flexible inventory management for growing businesses.</p>
            </div>
            <div className="flex flex-col items-center">
              <TrendingUp className="w-8 h-8 text-deep-slate mb-4" strokeWidth={1.5} />
              <h3 className="text-sm font-semibold tracking-widest uppercase mb-2">High ROI Margins</h3>
              <p className="text-sm text-gray-500">Lucrative pricing structure designed for rapid scaling.</p>
            </div>
            <div className="flex flex-col items-center">
              <FlaskConical className="w-8 h-8 text-deep-slate mb-4" strokeWidth={1.5} />
              <h3 className="text-sm font-semibold tracking-widest uppercase mb-2">Clinical Quality</h3>
              <p className="text-sm text-gray-500">100% vegan, dermatologist-tested premium formulations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-light text-deep-slate tracking-tight sm:text-4xl">Our Derma Range</h2>
            <p className="mt-4 text-base text-gray-500">High-demand, fast-moving formulations available for bulk distribution.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="group flex flex-col bg-medical-white overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="aspect-[4/5] bg-clinical-teal/30 relative flex items-center justify-center overflow-hidden p-8">
                <div className="w-full h-full bg-white/50 backdrop-blur-sm shadow-sm rounded border border-white/40 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  <span className="text-xs tracking-widest text-deep-slate/50 font-medium">SUNSCREEN 50GM</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-medium text-deep-slate mb-1">Water-Based Sunscreen</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">Silica-Free • Broad Spectrum</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs font-semibold tracking-widest text-deep-slate/60">B2B INQUIRY</span>
                  <Link href="/contact" className="text-sm font-medium text-deep-slate border-b border-deep-slate pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group flex flex-col bg-medical-white overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="aspect-[4/5] bg-clinical-teal/30 relative flex items-center justify-center overflow-hidden p-8">
                <div className="w-full h-full bg-white/50 backdrop-blur-sm shadow-sm rounded border border-white/40 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  <span className="text-xs tracking-widest text-deep-slate/50 font-medium">SERUM 30ML</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-medium text-deep-slate mb-1">20% Vitamin C Serum</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">Brightening • Antioxidant</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs font-semibold tracking-widest text-deep-slate/60">B2B INQUIRY</span>
                  <Link href="/contact" className="text-sm font-medium text-deep-slate border-b border-deep-slate pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group flex flex-col bg-medical-white overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="aspect-[4/5] bg-clinical-teal/30 relative flex items-center justify-center overflow-hidden p-8">
                <div className="w-full h-full bg-white/50 backdrop-blur-sm shadow-sm rounded border border-white/40 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  <span className="text-xs tracking-widest text-deep-slate/50 font-medium">NIGHT CREAM 15GM</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-medium text-deep-slate mb-1">Hyperpigmentation Night Cream</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">Even Tone • Renewal</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs font-semibold tracking-widest text-deep-slate/60">B2B INQUIRY</span>
                  <Link href="/contact" className="text-sm font-medium text-deep-slate border-b border-deep-slate pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 4 */}
            <div className="group flex flex-col bg-medical-white overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="aspect-[4/5] bg-clinical-teal/30 relative flex items-center justify-center overflow-hidden p-8">
                <div className="w-full h-full bg-white/50 backdrop-blur-sm shadow-sm rounded border border-white/40 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  <span className="text-xs tracking-widest text-deep-slate/50 font-medium">FACEWASH 100ML</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-medium text-deep-slate mb-1">Gentle Gentle Facewash</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">pH Balanced • Purifying</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs font-semibold tracking-widest text-deep-slate/60">B2B INQUIRY</span>
                  <Link href="/contact" className="text-sm font-medium text-deep-slate border-b border-deep-slate pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 5 */}
            <div className="group flex flex-col bg-medical-white overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 rounded-sm">
              <div className="aspect-[4/5] bg-clinical-teal/30 relative flex items-center justify-center overflow-hidden p-8">
                <div className="w-full h-full bg-white/50 backdrop-blur-sm shadow-sm rounded border border-white/40 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  <span className="text-xs tracking-widest text-deep-slate/50 font-medium">MOISTURIZER 100ML</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-medium text-deep-slate mb-1">Dermawhite Moisturizer</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1">Deep Hydration • Barrier Repair</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs font-semibold tracking-widest text-deep-slate/60">B2B INQUIRY</span>
                  <Link href="/contact" className="text-sm font-medium text-deep-slate border-b border-deep-slate pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Promo Card Placeholder */}
            <div className="flex flex-col bg-deep-slate text-medical-white overflow-hidden p-8 justify-center items-center text-center rounded-sm">
              <h3 className="text-2xl font-light mb-4">Secure Your Region</h3>
              <p className="text-sm text-white/70 mb-8 max-w-xs">Distributorships are filling fast. Partner with us today to lock in exclusive rights for your territory.</p>
              <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-sm text-deep-slate bg-medical-white hover:bg-gray-100 transition-all shadow-md">
                Apply for Franchise
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Callback Section */}
      <section id="callback" className="py-24 bg-medical-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-light text-deep-slate tracking-tight sm:text-4xl mb-4">Enquire for Franchise</h2>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            Fill out the form below to request our wholesale price list, promotional inputs, and available territories.
          </p>
          
          <div className="bg-clinical-teal/20 rounded-xl p-6 md:p-10 shadow-inner border border-clinical-teal/40 relative overflow-hidden">
             {/* Note: In a real environment, replace the src with actual Google Form embed URL */}
             <div className="relative z-10 bg-white rounded-lg p-8 shadow-sm border border-gray-100 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[300px]">
                <Handshake className="w-12 h-12 text-clinical-teal mb-4" />
                <h3 className="text-xl font-medium text-deep-slate mb-2">B2B Partnership Form</h3>
                <p className="text-sm text-gray-500 mb-6 text-center">Our sales director will contact you within 24 hours.</p>
                <button className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-sm text-medical-white bg-deep-slate hover:bg-deep-slate/90 transition-all shadow-md">
                  Launch Form
                </button>
                <p className="text-xs text-gray-400 mt-4">*This button will open our secure Google Form wrapper.</p>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
