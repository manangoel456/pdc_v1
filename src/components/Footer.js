import Link from "next/link";
import React from "react";
import { FaInstagram, FaFacebook, FaXTwitter, FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-deep-slate text-medical-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <span className="text-2xl font-bold tracking-widest uppercase text-medical-white mb-6 block">
              Barekyne
            </span>
            <p className="text-sm text-white/60 font-light leading-relaxed max-w-xs">
              Premium derma PCD franchise opportunities. High-margin clinical skincare formulations for distributors, wholesalers, and clinics.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-white/80">Business</h4>
            <ul className="space-y-3">
              <li><Link href="/franchise" className="text-sm text-white/60 hover:text-white transition-colors">PCD Pharma Franchise</Link></li>
              <li><Link href="/franchise" className="text-sm text-white/60 hover:text-white transition-colors">Exclusive Territories</Link></li>
              <li><Link href="/products" className="text-sm text-white/60 hover:text-white transition-colors">Product Catalog</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-white/80">Support</h4>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/faqs" className="text-sm text-white/60 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/shipping-returns" className="text-sm text-white/60 hover:text-white transition-colors">Shipping & Delivery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-white/80">Connect</h4>
            <div className="flex space-x-4">
              {/* Placeholders for social links */}
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <span className="sr-only">X</span>
                <FaXTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <FaLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-white/40 font-light">
            &copy; {new Date().getFullYear()} Barekyne. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-xs text-white/40 font-light">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
