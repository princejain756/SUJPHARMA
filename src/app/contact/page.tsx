import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600">
          Get in touch with Sujal Pharma for any inquiries or support.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Head Office</h2>
          <div className="space-y-4">
            <p className="text-gray-700">
              #63, 1st Floor, MSR Road, Gokula Extn, Opp. Divya MSR Apartments, Bangalore-560054
            </p>
            <div>
              <h3 className="font-semibold">Phone Number</h3>
              <p>+91 63638 26363</p>
              <p>+91 63638 26363 (whatsapp)</p>
            </div>
            <div>
              <h3 className="font-semibold">Support Mail</h3>
              <p>customersupport@sujal-pharma.in</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Drop Your Thoughts</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
            >
              SEND MESSAGE
            </button>
          </form>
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