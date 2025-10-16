import React from 'react';

const TrustStandardsBanner = () => {
  return (
    <section
      className="relative bg-cover bg-center py-20 lg:py-[100px] font-body"
      style={{
        backgroundImage: "url('https://www.apothecare.in/frontend/images/promo/home/03.webp')",
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#E94560] to-[#C0233C] bg-clip-text text-transparent inline-block font-display">
          Trust backed by Standards
        </h2>
        <p className="mt-4 text-white text-base sm:text-lg lg:text-xl max-w-2xl mx-auto">
          Prioritizing your health with the highest excellence of quality.
        </p>

        <div className="mt-8 sm:mt-12 max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 lg:p-8">
          <img
            src="https://www.apothecare.in/frontend/images/certification.jpg"
            alt="Certifications from IndiaMART, Justdial, Trade India, Google, ISO, and GMP"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default TrustStandardsBanner;