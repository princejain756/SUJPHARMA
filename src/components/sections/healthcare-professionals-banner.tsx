import React from 'react';
import { Camera } from 'lucide-react';

const SectionCurve = () => (
  <div className="absolute top-0 left-0 w-full overflow-hidden leading-none" aria-hidden="true">
    <svg
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className="relative block h-[80px] w-[calc(100%_+_1.3px)]"
    >
      <path
        d="M600,112.77C268.63,112.77,0,65.52,0,7.23V0h1200v7.23C1200,65.52,931.37,112.77,600,112.77Z"
        className="fill-background"
      ></path>
    </svg>
  </div>
);

const HealthcareProfessionalsBanner = () => {
  return (
    <section className="relative bg-[#F8E8E8] overflow-x-hidden">
      <SectionCurve />
      <div className="container relative z-10 pt-[180px] pb-[100px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 items-center">
          {/* Left Column: Text */}
          <div className="text-center lg:text-left">
            <h2 className="text-5xl lg:text-[3.25rem] font-bold text-primary leading-tight">
              Safe.
              <br />
              Simple.
              <br />
              Convenient<span className="text-accent">.</span>
            </h2>
            <h4 className="mt-6 text-2xl font-semibold text-accent">
              The Trusted Choice of Healthcare Professionals
            </h4>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              Leading doctors and healthcare providers rely on ApotheCare for timely, reliable medicines delivery. We ensure patients receive the medications they need — safely, efficiently, and with care.
            </p>
          </div>

          {/* Right Column: Image Placeholder */}
          <div className="row-start-1 lg:row-start-auto flex justify-center lg:justify-end items-end">
            <div className="relative w-full max-w-[550px] aspect-[1.09]">
              {/* 
                This is a placeholder because the specific image asset for this section was not provided.
                It is designed to match the layout and aspect ratio of the original image.
              */}
              <div className="w-full h-full bg-slate-200 rounded-lg flex items-center justify-center">
                <Camera className="w-16 h-16 text-slate-400" />
                <span className="sr-only">Placeholder for an image of healthcare professionals</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthcareProfessionalsBanner;