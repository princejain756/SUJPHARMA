import Link from 'next/link';

const TopBanner = () => {
  return (
    <div className="bg-gradient-to-r from-[#7b68b8] to-[#6b5aa8] font-display text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between px-4 py-4 lg:flex-row lg:px-8">
        <p className="text-center text-sm lg:text-left">
          Welcome to Apothecare Specialities Pvt Ltd Online Store!
        </p>
        <nav className="mt-2 lg:mt-0">
          <ul className="flex items-center space-x-6">
            <li>
              <Link href="https://www.apothecare.in/faqs" className="text-sm hover:underline">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="https://www.apothecare.in/contact" className="text-sm hover:underline">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default TopBanner;