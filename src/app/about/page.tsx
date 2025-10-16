import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Excellence In Healthcare At Your Doorstep
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          At a time when health is catching up with us all, you deserve the best. Our goal is to provide high class super-specialty medicines at affordable prices. Four years ago in one of Bangalore's hottest spots, the founder of Sujal Pharma committed themselves to improving healthcare services in India through pharmacy. To that end, they assembled a team of talented and like-minded individuals who had the same desire as theirs to excel and innovate.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">5+</div>
          <div className="text-sm text-gray-600">Years Of Trust</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">98%</div>
          <div className="text-sm text-gray-600">Customer Satisfaction</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">100+</div>
          <div className="text-sm text-gray-600">Cities Covered</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">24/7</div>
          <div className="text-sm text-gray-600">Support</div>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Sujal Pharma?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <Image
              src="/assets/about1.jpg"
              alt="Wide Range Of Medicines"
              width={200}
              height={150}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-semibold mb-2">Wide Range Of Medicines</h3>
            <p className="text-gray-600">
              We offer an extensive selection of super-specialty medicines, ensuring that you have access to the exact medication you need, when you need it.
            </p>
          </div>
          <div className="text-center">
            <Image
              src="/assets/about2.jpg"
              alt="Expert Consultation"
              width={200}
              height={150}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-semibold mb-2">Expert Consultation</h3>
            <p className="text-gray-600">
              Our team of pharmacists and health experts are here to provide personalized advice, helping you make informed decisions about your treatment.
            </p>
          </div>
          <div className="text-center">
            <Image
              src="/assets/about3.jpg"
              alt="Fast & Reliable Delivery"
              width={200}
              height={150}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-semibold mb-2">Fast & Reliable Delivery</h3>
            <p className="text-gray-600">
              With our efficient delivery system, you can count on us to get your medicines to you quickly and safely, no matter where you are.
            </p>
          </div>
          <div className="text-center">
            <Image
              src="/assets/about4.jpg"
              alt="Affordable Pricing"
              width={200}
              height={150}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-semibold mb-2">Affordable Pricing</h3>
            <p className="text-gray-600">
              We believe that cost should never be a barrier to good health. That's why we offer competitive pricing on all our medicines.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Image
          src="/assets/certification.jpg"
          alt="Certification"
          width={400}
          height={200}
          className="mx-auto rounded-lg"
        />
      </div>
    </div>
  );
}