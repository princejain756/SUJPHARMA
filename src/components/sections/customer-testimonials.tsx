"use client";

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Saurabh_S",
    time: "2 months ago",
    review: "Good service. I was looking for an injection which was provided to me by Apothecare at a competitive price. Most importantly their service is prompt and reliable.",
    avatarUrl: "https://www.apothecare.in/frontend/images/star/star1.png" // Placeholder, actual image is a full card
  },
  {
    name: "Yaseen_s",
    time: "a month ago",
    review: "Great experience well-packaged, & quality medicine",
    avatarUrl: "https://www.apothecare.in/frontend/images/star/star2.png"
  },
  {
    name: "prasad kulkarni",
    time: "2 months ago",
    review: "Prompt service and commitment towards delivery are on spot. Most importantly their attitude to go an extra mile and arrange medicines which were not readily available is what impressed me. Wish them all the best. Thank you for your service and gratitude. Will always be in touch with you.",
    avatarUrl: "https://www.apothecare.in/frontend/images/star/star3.png"
  },
  {
    name: "Nayan Gohil",
    time: "2 months ago",
    review: "Excellent service, quick response from the team. Also they provide a good discount on most of the medicines. Very happy with the team.",
    avatarUrl: "https://www.apothecare.in/frontend/images/star/star4.png"
  },
  {
    name: "Manish Jain",
    time: "2 months ago",
    review: "Best rates. On time delivery of medicine. Would recommend to all people who are looking for onco medicine.",
    avatarUrl: "https://www.apothecare.in/frontend/images/star/star5.png"
  },
  {
    name: "Mayank Patel",
    time: "2 months ago",
    review: "Very good person Mr Chetan. He understands the patient's needed. Good services.",
    avatarUrl: "https://www.apothecare.in/frontend/images/star/star6.png"
  }
];

// As actual profile images aren't provided as separate assets, we'll use a map to find the full card image which contains the profile pic.
// In a real scenario, these would be separate image URLs.
const profileImageMap: { [key: string]: string } = {
  "Saurabh_S": "https://lh3.googleusercontent.com/a-/ALV-UjXDoT6Rcm0GqUUMMvY0Z8s-r_q-4_3e3t4Yx3Bx0w=w60-h60-p-rp-mo-br100",
  "Yaseen_s": "https://lh3.googleusercontent.com/a/ACg8ocKw_uH6qgYx7Z3w-0_I7vI2G9P5Rz_rWJ5lY4kP=w60-h60-p-rp-mo-br100",
  "prasad kulkarni": "https://lh3.googleusercontent.com/a/ACg8ocK-9Z8_q1Q-HjX8d8q1qJ_z5n7w_1G5J3Z4uQ8r=w60-h60-p-rp-mo-br100",
  "Nayan Gohil": "https://lh3.googleusercontent.com/a/ACg8ocK8A6g_B3I-x0e8J_H-Z8b7o5j6T_U_9A9iK7f0=w60-h60-p-rp-mo-br100",
  "Manish Jain": "https://lh3.googleusercontent.com/a/ACg8ocIGtK5fR-C-J-yYg2WjP9H-A7yG-5mE3m_lVjGq=w60-h60-p-rp-mo-br100",
  "Mayank Patel": "https://lh3.googleusercontent.com/a-/ALV-UjVj1I_3B-A7k-r-i-D9m4A_J6v9Y-v-u7X0Q0e-=w60-h60-p-rp-mo-br100"
};

const GoogleIcon = ({...props}) => (
  <svg viewBox="0 0 48 48" {...props}>
    <path fill="#4285F4" d="M43.611 20.083H24v8.835h11.303c-1.649 4.657-6.08 8.12-11.303 8.12-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path>
    <path fill="#34A853" d="M43.611 20.083H24v8.835h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 7.151 7.151C39.102 39.645 44 32.5 44 24c0-1.341-.138-2.65-.389-3.917z"></path>
    <path fill="#FBBC05" d="M6.306 14.691c-1.321 2.35-2.071 5.09-2.071 8.019s.75 5.669 2.071 8.019l-5.352 4.135C.992 31.398 0 27.846 0 24c0-3.846.992-7.398 2.682-10.31l5.352 4.135-.332.866z"></path>
    <path fill="#EB4335" d="M24 11.165c3.545 0 6.433 1.449 8.28 3.149l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691l5.352 4.135C13.265 13.535 18.281 11.165 24 11.165z"></path>
  </svg>
);


const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => {
  const profilePic = profileImageMap[testimonial.name];
  return (
    <div className="flex-shrink-0 w-[380px] bg-white p-4 rounded-xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="relative w-[60px] h-[60px]">
            {profilePic && 
              <Image 
                src={profilePic} 
                alt={testimonial.name}
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
            }
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-white rounded-full flex items-center justify-center border">
              <GoogleIcon className="w-3 h-3"/>
            </div>
          </div>
          <div>
            <p className="font-semibold text-brand-deep-purple text-base">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.time}</p>
          </div>
        </div>
      </div>
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-[#fbbc05] fill-[#fbbc05]" />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{testimonial.review}</p>
    </div>
  );
};


export default function CustomerTestimonials() {
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="bg-[#FAFAFA] py-[60px]">
      <div className="container mx-auto">
        <h2 className="text-[40px] font-bold text-center text-brand-deep-purple font-display mb-12">
          Trusted by Thousands: Customer Insights
        </h2>
      </div>
      <div className="scroller-container w-full overflow-hidden relative group">
         <div 
          className="absolute left-0 top-0 bottom-0 w-24 z-10"
          style={{background: 'linear-gradient(to right, #FAFAFA, transparent)'}}
        />
        <div 
          className="flex gap-6"
          style={{
            animation: 'testimonial-scroll 80s linear infinite',
            animationPlayState: 'running'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.animationPlayState = 'paused';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.animationPlayState = 'running';
          }}
        >
          {duplicatedTestimonials.map((item, index) => (
            <TestimonialCard key={index} testimonial={item} />
          ))}
        </div>
        <div 
          className="absolute right-0 top-0 bottom-0 w-24 z-10"
          style={{background: 'linear-gradient(to left, #FAFAFA, transparent)'}}
        />
      </div>
    </section>
  );
}