import React from "react";
import { FlaskConical } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4 sm:px-6 lg:px-8 min-h-[60vh] bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto text-center w-full">
        <h1 className="text-4xl font-light text-deep-slate tracking-tight mb-4">Get Connected</h1>
        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          Request a consultation or a callback from our skincare experts to discuss your personalized routine.
        </p>
        
        <div id="callback" className="bg-clinical-teal/20 rounded-xl p-6 md:p-10 shadow-inner border border-clinical-teal/40 relative overflow-hidden">
            <div className="relative z-10 bg-white rounded-lg p-8 shadow-sm border border-gray-100 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[300px]">
              <FlaskConical className="w-12 h-12 text-clinical-teal mb-4" />
              <h3 className="text-xl font-medium text-deep-slate mb-2">Expert Consultation Form</h3>
              <p className="text-sm text-gray-500 mb-6 text-center">We will connect with you within 24 hours.</p>
              <button className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-sm text-medical-white bg-deep-slate hover:bg-deep-slate/90 transition-all shadow-md">
                Launch Form
              </button>
              <p className="text-xs text-gray-400 mt-4">*This button will open our secure Google Form wrapper.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
