import Link from 'next/link';

const CtaBanner = () => {
  return (
    <section className="w-full bg-gradient-to-r from-[#4B3B7B] to-[#3B2B6B] py-[120px]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center px-4 text-center">
        <h2 className="text-[32px] font-bold leading-tight text-white mb-4">
          Shop Certified, Trusted Medicines for Better Health — Delivered by ApotheCare Today!
        </h2>
        <p className="text-[18px] text-white mb-8">
          Apothecare Specialities Pvt Ltd is your all-in-one health partner.
        </p>
        <Link
          href="/shop"
          className="flex h-12 w-40 items-center justify-center rounded-md bg-white text-base font-semibold text-primary transition-colors hover:bg-gray-100"
        >
          SHOP NOW
        </Link>
      </div>
    </section>
  );
};

export default CtaBanner;